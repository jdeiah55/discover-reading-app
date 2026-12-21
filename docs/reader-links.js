export const libraryStorageKey='discover-personal-library-v1',requestsKey='discover-reader-link-requests-v1';
export const readerScope=()=>window.DiscoverStorage?.mode==='presentation'?'presentation-public-domain-v2':window.DiscoverStorage?.mode||'personal';
export const readerStorage=()=>window.DiscoverStorage||localStorage;
export function identity(title,author){const normalize=value=>String(value||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{N}\p{M}]+/gu,' ').trim();return normalize(String(title||'').replace(/\s*\([^)]*(?:#\d|book\s*\d)[^)]*\)\s*$/i,''))+'|'+normalize(author);}
export function libraryEntries(){try{const state=JSON.parse(readerStorage().getItem(libraryStorageKey)||'null');return Array.isArray(state?.entries)?state.entries.filter(entry=>typeof entry.id==='string'&&typeof entry.title==='string'&&typeof entry.author==='string'):[];}catch{return [];}}
export function matchingEntries(file,entries=libraryEntries()){if(!file.author?.trim())return [];return entries.filter(entry=>identity(entry.title,entry.author)===identity(file.title,file.author));}
export function linkedTo(file,entry){if(file.scope!==readerScope())return false;if(file.libraryLink)return file.libraryLink.id===entry.id&&file.libraryLink.identity===identity(entry.libraryIdentity?.title||entry.title,entry.libraryIdentity?.author||entry.author);return Boolean(file.author?.trim())&&identity(file.title,file.author)===identity(entry.title,entry.author);}
export function roomUrl(parameters={}){const url=new URL('reader.html',location.href),current=new URLSearchParams(location.search);for(const name of ['demo','mode','v'])if(current.has(name))url.searchParams.set(name,current.get(name));for(const [key,value]of Object.entries(parameters))if(value!==undefined&&value!==null)url.searchParams.set(key,value);return url.href;}
export function discoverUrl(parameters={}){const url=new URL('index.html',location.href),current=new URLSearchParams(location.search);for(const name of ['demo','mode','v'])if(current.has(name))url.searchParams.set(name,current.get(name));for(const [key,value]of Object.entries(parameters))url.searchParams.set(key,value);url.hash='library-browser';return url.href;}
export function requestedAttachment(){const id=new URLSearchParams(location.search).get('attach');return id?libraryEntries().find(entry=>entry.id===id)||null:null;}
export function queueConnection(request){let pending=[];try{pending=JSON.parse(readerStorage().getItem(requestsKey)||'[]');}catch{}if(!Array.isArray(pending))pending=[];const id=crypto.randomUUID();pending=pending.filter(item=>item.key!==request.key).slice(-29);pending.push({...request,id,created:Date.now()});readerStorage().setItem(requestsKey,JSON.stringify(pending));return id;}
let connection;
export function openReaderDatabase(){if(!connection)connection=new Promise((resolve,reject)=>{const request=indexedDB.open('discover-reading-room-v1',1);request.onupgradeneeded=()=>request.result.createObjectStore('books',{keyPath:'key'});request.onsuccess=()=>resolve(request.result);request.onerror=()=>{connection=null;reject(request.error);};request.onblocked=()=>{connection=null;reject(Error('Close other Reading Room tabs and try again.'));};});return connection;}
export async function readerFiles(){const db=await openReaderDatabase();return new Promise((resolve,reject)=>{const tx=db.transaction('books'),request=tx.objectStore('books').getAll();request.onsuccess=()=>resolve(request.result.filter(file=>file.scope===readerScope()));request.onerror=()=>reject(request.error);});}
export async function connectStoredFile(key,entry){const db=await openReaderDatabase();return new Promise((resolve,reject)=>{const tx=db.transaction('books','readwrite'),store=tx.objectStore('books'),request=store.get(key);let result;request.onsuccess=()=>{const file=request.result;if(!file||file.scope!==readerScope()){tx.abort();return;}file.libraryLink={id:entry.id,title:entry.title,author:entry.author,identity:identity(entry.title,entry.author)};store.put(file);result=file;};tx.oncomplete=()=>resolve(result);tx.onabort=()=>reject(Error('The file is no longer in this reading shelf.'));tx.onerror=()=>reject(tx.error);});}

// Shared presentation PDFs are downloaded only when read or explicitly backed up.
export async function ensureReadingFile(book){
 if(book.file instanceof Blob)return book.file;
 if(book.scope!=='presentation-public-domain-v2'||readerScope()!=='presentation-public-domain-v2'||!book.remoteUrl)throw Error('The reading file is missing.');
 const url=new URL(book.remoteUrl,location.href),root=new URL('presentation-books/',location.href);
 if(url.origin!==location.origin||!url.pathname.startsWith(root.pathname)||!url.pathname.endsWith('.pdf'))throw Error('Invalid presentation reading file.');
 const response=await fetch(url,{signal:AbortSignal.timeout(120000)});if(!response.ok)throw Error('This presentation book could not be downloaded. Check your connection and try again.');
 const blob=await response.blob();if(blob.size>50*1024*1024||!blob.size)throw Error('Invalid presentation book size.');
 book.file=new File([blob],book.name||'presentation-book.pdf',{type:'application/pdf',lastModified:book.modified||0});
 const db=await openReaderDatabase();await new Promise((resolve,reject)=>{const tx=db.transaction('books','readwrite'),os=tx.objectStore('books'),req=os.get(book.key);req.onsuccess=()=>{if(req.result){req.result.file=book.file;os.put(req.result);}};tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});
 return book.file;
}

export function hasReadingFile(book){
 if(book.file instanceof Blob)return true;
 if(book.scope!=='presentation-public-domain-v2'||readerScope()!=='presentation-public-domain-v2'||!book.remoteUrl)return false;
 try{const url=new URL(book.remoteUrl,location.href),root=new URL('presentation-books/',location.href);return url.origin===location.origin&&url.pathname.startsWith(root.pathname)&&url.pathname.endsWith('.pdf');}catch{return false;}
}
