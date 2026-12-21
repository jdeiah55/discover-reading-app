import {readerFiles,openReaderDatabase,linkedTo,libraryEntries,readerStorage,readerScope,libraryStorageKey,identity} from './reader-links.js?v=public-domain-2';
const node=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
let active=false;
export async function openBookRemoval({entryId=null,fileKeys=null,onRemoved=()=>{}}={}){
 if(active)return;active=true;
 try{
 const entry=libraryEntries().find(e=>e.id===entryId),all=await readerFiles(),files=fileKeys?all.filter(f=>fileKeys.includes(f.key)):entry?all.filter(f=>linkedTo(f,entry)):[];
 if(!entry&&!files.length)throw Error('This book is no longer available.');
 const dialog=node('dialog');dialog.id='book-removal-dialog';dialog.setAttribute('aria-labelledby','removal-title');
 const title=node('h2','Remove a book'),name=node('p',entry?.title||files[0].title),explain=node('p','Choose what to remove from this browser. Original files outside Discover are unaffected.');title.id='removal-title';dialog.append(title,name,explain);
 const form=node('form'),choices=node('fieldset');choices.append(node('legend','What should be removed?'));
 const modes=[...(entry?[['entry','Library entry only','Keep every attached file, reading position and annotation.']]:[]),...(files.length?[['files',files.length===1?'Attached file only':'Attached files only','Delete the selected copies, their covers, reading positions and annotations. Keep the library entry.']]:[]),...(entry&&files.length?[['both','Library entry and selected files','Remove the entry and permanently delete the selected copies and their annotations from this browser.']]:[])];
 for(const [value,label,detail]of modes){const row=node('label'),radio=node('input');radio.type='radio';radio.name='removal-mode';radio.value=value;radio.checked=value===modes[0][0];row.append(radio,node('strong',label),node('small',detail));choices.append(row);}form.append(choices);
 const copies=node('fieldset');copies.id='removal-copies';copies.append(node('legend','Copies to delete'));
 for(const file of files){const row=node('label'),box=node('input');box.type='checkbox';box.value=file.key;box.checked=true;box.name='removal-copy';row.append(box,node('span',`${file.filename||file.title} · ${file.kind.toUpperCase()} · ${(file.annotations||[]).length} annotations`));copies.append(row);}if(files.length)form.append(copies);
 const warning=node('p','File deletion cannot be undone here. Download a full backup from Settings first if you may want these copies or notes later.');warning.id='removal-warning';form.append(warning);
 const error=node('p');error.id='removal-error';error.setAttribute('role','alert');const buttons=node('div'),cancel=node('button','Cancel'),confirm=node('button','Remove library entry');buttons.className='dialog-actions';cancel.type='button';cancel.onclick=()=>dialog.close();confirm.type='submit';confirm.id='removal-confirm';confirm.className='gold-button';buttons.append(cancel,confirm);form.append(error,buttons);dialog.append(form);document.body.append(dialog);
 const style=node('style');style.textContent='#book-removal-dialog{width:min(580px,94vw);max-height:88dvh;overflow:auto;background:#10281e;color:#f1e7ce;border:1px solid #c7a75b;border-radius:12px;padding:24px}#book-removal-dialog label{display:grid;grid-template-columns:22px 1fr;gap:6px 10px;padding:10px 0;cursor:pointer}#book-removal-dialog input{width:18px;height:18px;accent-color:#c9aa62;margin:3px 0}#book-removal-dialog small{grid-column:2;line-height:1.5}#book-removal-dialog fieldset{border:1px solid #ad905255;margin:14px 0;padding:10px 14px}#book-removal-dialog p{line-height:1.5}#removal-error{color:#ffd2bb}#book-removal-dialog::backdrop{background:#0009}';dialog.append(style);
 const mode=()=>form.querySelector('[name=removal-mode]:checked').value;
 const sync=()=>{copies.hidden=mode()==='entry';warning.hidden=mode()==='entry';confirm.textContent=mode()==='entry'?'Remove library entry':mode()==='both'?'Remove entry and delete selected files':'Delete selected files';};form.onchange=sync;sync();
 form.onsubmit=async event=>{event.preventDefault();confirm.disabled=true;cancel.disabled=true;error.textContent='';try{const keys=mode()==='entry'?[]:[...form.querySelectorAll('[name=removal-copy]:checked')].map(n=>n.value);if(mode()!=='entry'&&!keys.length)throw Error('Select at least one attached copy to delete.');await removeStoredBook({entryId:mode()==='files'?null:entry.id,fileKeys:keys});dialog.close();await onRemoved();}catch(e){error.textContent=e.message;}finally{confirm.disabled=false;cancel.disabled=false;}};
 dialog.addEventListener('cancel',event=>{if(confirm.disabled)event.preventDefault();});
 dialog.addEventListener('close',()=>{dialog.remove();active=false;},{once:true});dialog.showModal();
 }catch(e){active=false;throw e;}
}
export async function removeStoredBook({entryId=null,fileKeys=[]}){
 const storage=readerStorage(),before=storage.getItem(libraryStorageKey),raw=before?JSON.parse(before):null;
 if(entryId&&!raw?.entries?.some(e=>e.id===entryId))throw Error('The library entry changed. Close this dialog and try again.');
 const entry=raw?.entries?.find(e=>e.id===entryId),index=raw?.entries?.findIndex(e=>e.id===entryId),saved=entryId&&window.DiscoverApp?.hasSaved(entryId),taste=entryId&&window.DiscoverApp?.getProfile();
 const keepLinks=entryId?(await readerFiles()).filter(f=>linkedTo(f,entry)&&!f.libraryLink&&!fileKeys.includes(f.key)):[];
 const writeEntry=()=>{if(entryId&&storage.getItem(libraryStorageKey)!==before)throw Error('Your library changed in another tab. Close this dialog and try again.');if(entryId)storage.setItem(libraryStorageKey,JSON.stringify({...raw,entries:raw.entries.filter(e=>e.id!==entryId),change:'remove'}));};
 const keys=[...new Set([...fileKeys,...keepLinks.map(f=>f.key)])];if(!keys.length){writeEntry();}else{
 const db=await openReaderDatabase();let wrote=false;
 await new Promise((resolve,reject)=>{const tx=db.transaction('books','readwrite'),store=tx.objectStore('books');let remaining=keys.length,problem=null;const retained=[];
 const fail=e=>{problem=e;try{tx.abort();}catch{}};
 for(const key of keys){const request=store.get(key);request.onsuccess=()=>{if(!request.result||request.result.scope!==readerScope())return fail(Error('An attached copy changed. Nothing was removed.'));if(keepLinks.some(f=>f.key===key))retained.push(request.result);if(--remaining===0){try{writeEntry();wrote=Boolean(entryId);for(const f of retained){f.libraryLink={id:entry.id,title:entry.title,author:entry.author,identity:identity(entry.title,entry.author)};store.put(f);}for(const k of fileKeys)store.delete(k);}catch(e){fail(e);}}};}
 tx.oncomplete=resolve;tx.onerror=()=>{};tx.onabort=()=>{try{if(wrote){const current=storage.getItem(libraryStorageKey),expected=JSON.stringify({...raw,entries:raw.entries.filter(e=>e.id!==entryId),change:'remove'});if(current===expected){if(before===null)storage.removeItem(libraryStorageKey);else storage.setItem(libraryStorageKey,before);}else{const latest=JSON.parse(current);if(!Array.isArray(latest?.entries))throw Error('Library changed during rollback');if(!latest.entries.some(e=>e.id===entryId)){latest.entries.splice(Math.min(index,latest.entries.length),0,entry);storage.setItem(libraryStorageKey,JSON.stringify(latest));}}}}catch{return reject(Error('Restore the library from your backup: browser storage failed during rollback.'));}reject(problem||tx.error||Error('Removal could not be saved. Nothing was removed.'));};});
 }
 window.PersonalLibrary?.reloadStored?.();if(entryId&&!fileKeys.length)window.DiscoverRemovalUndo?.(entry,index,saved,taste);window.dispatchEvent(new Event('discover-reader-files-changed'));await window.DiscoverSyncReadingFiles?.();
}
window.DiscoverRemoval={open:openBookRemoval};
