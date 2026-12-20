'use strict';
(function(root){
 const gentle=new Set(['cozy','hopeful','heartwarming','comforting','lighthearted','uplifting']);
 function options(kind,current,candidates,supports){
  const field=kind==='different'?'genre':'mood',key=field==='genre'?'genres':'moods';
  const source=new Set((current?.[key]||[]).map(x=>x.toLowerCase()));
  const available=[...new Set(candidates.flatMap(b=>b[key]||[]))].filter(label=>candidates.some(b=>supports(b,field,label)));
  const values=available.filter(label=>kind==='same'?source.has(label.toLowerCase()):kind==='gentler'?gentle.has(label.toLowerCase()):!source.has(label.toLowerCase())).sort((a,b)=>a.localeCompare(b));
  return {field,values};
 }
 function nextRows(current,criteria,profile,context,core){
  const ids=new Set(context.readyOnly?context.readableIds:root.PersonalLibrary.ids);
  for(const book of root.PersonalLibrary.books)if(book.id===current.id||(current.workKey&&book.workKey===current.workKey))ids.delete(book.id);
  return core.recommendations(profile,criteria,{candidateIds:ids}).filter(row=>row.exact);
 }
 const api={options,nextRows};
 if(typeof module!=='undefined')module.exports=api;else root.ReadingCompanionCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
