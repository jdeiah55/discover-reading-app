/* PDF text-node geometry only: element boxes and line-break boxes are not glyphs. */
function nodes(layer){const walker=document.createTreeWalker(layer,NodeFilter.SHOW_TEXT),out=[];let n;while(n=walker.nextNode())if(n.textContent)out.push(n);return out;}
export function selectedRects(range,layer,paper){
 const out=[];
 for(const text of nodes(layer)){
  if(!range.intersectsNode(text))continue;
  const start=text===range.startContainer?range.startOffset:0,end=text===range.endContainer?range.endOffset:text.length;
  if(end<=start)continue;const fragment=document.createRange();fragment.setStart(text,start);fragment.setEnd(text,end);
  for(const r of fragment.getClientRects()){
   const left=Math.max(r.left,paper.left),right=Math.min(r.right,paper.right),top=Math.max(r.top,paper.top),bottom=Math.min(r.bottom,paper.bottom);
   if(right-left<.5||bottom-top<.5||bottom-top>paper.height*.2)continue;
   const rect={x:(left-paper.left)/paper.width,y:(top-paper.top)/paper.height,w:(right-left)/paper.width,h:(bottom-top)/paper.height};
   if(!out.some(p=>Math.abs(p.x-rect.x)<.0005&&Math.abs(p.y-rect.y)<.0005&&Math.abs(p.w-rect.w)<.0005&&Math.abs(p.h-rect.h)<.0005))out.push(rect);
  }
 }
 const merged=[];
 for(const r of out.sort((a,b)=>a.y-b.y||a.x-b.x)){
  const row=merged.find(p=>Math.abs(p.y-r.y)<Math.min(p.h,r.h)*.25&&Math.abs(p.h-r.h)<Math.max(p.h,r.h)*.25&&r.x>=p.x-.001&&r.x-p.x-p.w<=Math.max(p.h,r.h)*1.8);
  if(row)row.w=Math.max(row.x+row.w,r.x+r.w)-row.x;else merged.push({...r});
 }
 return merged;
}
const indexCache=new WeakMap();
const canon=value=>value.normalize('NFKC').replace(/[\s\u00ad]/gu,'');
export function quoteRects(quote,layer,paper){
 const target=canon(String(quote||''));if(!target)return null;
 let index=indexCache.get(layer);if(!index){let flat='';const map=[];
 for(const text of nodes(layer)){let offset=0;for(const char of text.textContent){const normalized=canon(char);for(let i=0;i<normalized.length;i++){flat+=normalized[i];map.push({text,start:offset,end:offset+char.length});}offset+=char.length;}}index={flat,map};indexCache.set(layer,index);}
 const {flat,map}=index;const at=flat.indexOf(target);if(at<0||flat.indexOf(target,at+1)!==-1)return null;
 const first=map[at],last=map[at+target.length-1],range=document.createRange();range.setStart(first.text,first.start);range.setEnd(last.text,last.end);const rects=selectedRects(range,layer,paper);return rects.length?rects:null;
}
export function paintSelection(page,rects){
 let preview=page.querySelector('.pdf-selection-preview');if(!preview){preview=document.createElement('div');preview.className='pdf-selection-preview';preview.setAttribute('aria-hidden','true');page.append(preview);}preview.replaceChildren();
 for(const r of rects){const mark=document.createElement('i');Object.assign(mark.style,{left:r.x*100+'%',top:r.y*100+'%',width:r.w*100+'%',height:r.h*100+'%'});preview.append(mark);}
}
export function clearSelectionPreview(){for(const n of document.querySelectorAll('.pdf-selection-preview'))n.remove();}
