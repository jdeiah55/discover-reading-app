 'use strict';
(() => {
 if(window.DiscoverStorage?.mode!=='presentation')return;
 window.DiscoverDemoFilesReady=(async()=>{
  const response=await fetch(new URL('presentation-books/manifest.json',location.href));
  if(!response.ok)throw Error('The presentation books could not be loaded. Refresh and try again.');
  const manifest=await response.json();if(manifest.version!==1||manifest.collection!=='public-domain-v2'||manifest.books.length!==29)throw Error('The presentation collection is incomplete.');
  if(!location.pathname.endsWith('/reader.html')){if(document.readyState==='loading')await new Promise(resolve=>document.addEventListener('DOMContentLoaded',resolve,{once:true}));if(!window.DiscoverPresentationSeedReady)throw Error('The presentation seed did not initialize.');await window.DiscoverPresentationSeedReady;}
  const db=await new Promise((resolve,reject)=>{const req=indexedDB.open('discover-reading-room-v1',1);req.onupgradeneeded=()=>req.result.createObjectStore('books',{keyPath:'key'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
  try{await new Promise((resolve,reject)=>{const tx=db.transaction('books','readwrite'),store=tx.objectStore('books');for(const book of manifest.books){if(book.scope!=='presentation-public-domain-v2'||!book.remoteUrl?.startsWith('presentation-books/')){tx.abort();return;}const req=store.get(book.key);req.onsuccess=()=>{if(!req.result)store.put(book);};}tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(Error('The presentation shelf could not be saved.'));});}finally{db.close();}
  window.dispatchEvent(new Event('discover-reader-files-changed'));
  return manifest.books.length;
 })();
 // The app and reader await this promise; avoid an unhandled rejection before they start.
 window.DiscoverDemoFilesReady.catch(()=>{});
})();
