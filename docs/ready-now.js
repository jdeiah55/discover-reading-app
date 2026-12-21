import {hasReadingFile,readerFiles, linkedTo, readerStorage} from './reader-links.js?v=public-domain-2';
const storage=readerStorage();
async function start(){
  for(let i=0;i<300&&!document.querySelector('#screen-discover .room-page-heading');i++)await new Promise(r=>setTimeout(r,50));
  const heading=document.querySelector('#screen-discover .room-page-heading');
  if(!heading||!window.DiscoverApp?.setReadAvailability)return;
  const bar=document.createElement('div');bar.className='ready-now-bar';
  bar.innerHTML='<label><input type="checkbox" id="discover-ready-now"> Ready to read now</label><p id="ready-now-status" role="status">Checking reading files…</p>';
  heading.after(bar);const input=bar.querySelector('input'),status=bar.querySelector('p');
  try{input.checked=storage.getItem('discover-ready-now-v1')==='true';}catch{}
  let ids=[],revision=0;
  const apply=()=>DiscoverApp.setReadAvailability(ids,input.checked);
  input.onchange=()=>{try{storage.setItem('discover-ready-now-v1',String(input.checked));}catch{}apply();updateText();};
  function updateText(){status.textContent=input.checked?ids.length?`${ids.length} library ${ids.length===1?'book has':'books have'} a PDF or EPUB here. Search, reading paths and Fate use only these books.`:'No linked reading files are available here. Upload a PDF or EPUB in Library, or turn this off to search your full collection.':'Search your full collection. Turn on to use only books with a PDF or EPUB in this browser.';}
  async function refresh(){const token=++revision;try{const files=await readerFiles();if(token!==revision)return;ids=PersonalLibrary.books.filter(book=>files.some(file=>hasReadingFile(file)&&['pdf','epub'].includes(file.kind)&&linkedTo(file,book))).map(book=>book.id);apply();updateText();}catch{if(token!==revision)return;ids=[];apply();status.textContent='Reading files could not be checked. Turn this off to search your full collection, or reload to try again.';}}
  for(const event of ['discover-reader-files-changed','personal-library-change','focus','storage'])window.addEventListener(event,refresh);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
  apply();await refresh();
}
start();
