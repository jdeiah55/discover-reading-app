import json
from pathlib import Path
import sys
import tempfile
import threading
import unittest
sys.path.insert(0,str(Path(__file__).resolve().parent))
from enrichment_jobs import Manager,JobError
from book_apis import LookupError


def credentials():
    return {'booksKey':'test-private-books', 'geminiKey':'test-private-gemini', 'model':'gemini-test'}


class FakeClient:
    calls=[]
    def __init__(self,*_):pass
    def lookup(self,title,author):
        self.calls.append(title)
        return {'requested':{'title':title,'author':author},'providers':{'Google Books':'responded'},'candidates':[]}
    def classify(self,*_):return []


class Tests(unittest.TestCase):
    def setUp(self):
        self.directory=tempfile.TemporaryDirectory();FakeClient.calls=[]
        self.manager=Manager(self.directory.name,credentials,FakeClient,interval=0)
    def tearDown(self):
        if self.manager.worker:self.manager.worker.join(3)
        self.directory.cleanup()
    def books(self,n=2):return [{'title':'Book '+str(i),'author':'Author'} for i in range(n)]
    def finish(self):
        self.manager.worker.join(3);self.assertFalse(self.manager.worker.is_alive())
    def test_batch_completes_and_never_persists_keys(self):
        job=self.manager.create(self.books(),True);self.finish();result=self.manager.status(job['id'])
        self.assertEqual(result['state'],'complete');self.assertEqual(len(FakeClient.calls),2)
        text=''.join(p.read_text() for p in Path(self.directory.name).glob('*'))
        self.assertNotIn('test-private',text);self.assertNotIn('test-private',json.dumps(self.manager.config()))
        self.manager.resume(job['id']);self.assertEqual(len(FakeClient.calls),2)
    def test_five_book_limit_and_invalid_ids(self):
        with self.assertRaises(JobError):self.manager.create(self.books(6))
        with self.assertRaises(JobError):self.manager.status('../../other')
    def test_automatic_queue_chunk_carries_group_and_cached_source_mode(self):
        modes=[]
        class CachedClient(FakeClient):
            def lookup(self,title,author,cached_open_library=False):
                modes.append(cached_open_library);return super().lookup(title,author)
        self.manager.client_factory=CachedClient
        job=self.manager.create(self.books(),True,automatic=True,cached_open_library=True,assignment='c'*32);self.finish();result=self.manager.status(job['id'])
        self.assertTrue(result['automatic']);self.assertEqual(result['assignment'],'c'*32);self.assertEqual(modes,[True,True])
    def test_repeated_same_run_chunk_is_idempotent(self):
        first=self.manager.create(self.books(),True,automatic=True,assignment='d'*32);self.finish()
        repeat=self.manager.create(self.books(),True,automatic=True,assignment='d'*32)
        self.assertEqual(first['id'],repeat['id']);self.assertEqual(len(FakeClient.calls),2)
    def test_pause_resume_keeps_finished_books(self):
        started,release=threading.Event(),threading.Event()
        class BlockingClient(FakeClient):
            def lookup(self,title,author):
                started.set();release.wait(3);return super().lookup(title,author)
        self.manager.client_factory=BlockingClient
        job=self.manager.create(self.books(),True);self.assertTrue(started.wait(2))
        self.manager.pause(job['id']);release.set();self.finish()
        self.assertEqual(self.manager.status(job['id'])['state'],'paused');self.assertEqual(len(FakeClient.calls),1)
        self.manager.resume(job['id']);self.finish();self.assertEqual(len(FakeClient.calls),2)
    def test_quota_pauses_without_processing_remaining_books(self):
        class QuotaClient(FakeClient):
            def classify(self,*_):raise LookupError('Gemini: quota reached; no paid fallback.')
        self.manager.client_factory=QuotaClient
        job=self.manager.create(self.books(),True);self.finish();result=self.manager.status(job['id'])
        self.assertEqual(result['state'],'paused');self.assertEqual(len(FakeClient.calls),1)
        self.assertIsNotNone(result['items'][0]['report']);self.assertEqual(result['items'][1]['state'],'pending')
    def test_restart_does_not_automatically_call_providers(self):
        job=self.manager.create(self.books(1));self.finish()
        path=Path(self.directory.name)/(job['id']+'.json');raw=json.loads(path.read_text());raw['state']='running';raw['items'][0]['state']='running';path.write_text(json.dumps(raw))
        other=Manager(self.directory.name,credentials,FakeClient,interval=0)
        self.assertEqual(other.status(job['id'])['state'],'paused');self.assertIsNone(other.worker)
    def test_catalog_quota_does_not_trigger_an_ai_request(self):
        class CatalogQuotaClient(FakeClient):
            ai_calls=0
            def lookup(self,title,author):
                report=super().lookup(title,author);report['providers']={'Open Library':'responded','Google Books':'Google Books: quota reached.'};return report
            def classify(self,*_):
                CatalogQuotaClient.ai_calls+=1;return []
        self.manager.client_factory=CatalogQuotaClient
        job=self.manager.create(self.books(),True);self.finish()
        self.assertEqual(self.manager.status(job['id'])['state'],'paused');self.assertEqual(CatalogQuotaClient.ai_calls,0)
    def test_unknown_errors_do_not_leak_keys(self):
        class BrokenClient(FakeClient):
            def lookup(self,*_):raise RuntimeError('test-private-books')
        self.manager.client_factory=BrokenClient
        job=self.manager.create(self.books());self.finish()
        self.assertNotIn('test-private',json.dumps(self.manager.status(job['id'])))



class ISBNJobs(unittest.TestCase):
    def test_isbn_reaches_lookup_and_invalid_identifiers_are_rejected(self):
        calls=[]
        class ISBNClient(FakeClient):
            def lookup(self,title,author,**options):
                calls.append(options);return {'requested':{'title':title,'author':author},'providers':{'Google Books':'responded'},'candidates':[]}
        with tempfile.TemporaryDirectory() as directory:
            manager=Manager(directory,credentials,ISBNClient,interval=0)
            job=manager.create([{'title':'Fixture','author':'Writer','isbn':'978-0-306-40615-7'}])
            manager.worker.join(3)
            self.assertEqual(calls,[{'isbn':'9780306406157'}])
            with self.assertRaises(JobError):manager.create([{'title':'Fixture','author':'Writer','isbn':'not-isbn'}])

if __name__=='__main__':unittest.main()
