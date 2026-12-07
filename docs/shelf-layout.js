const watchers=new WeakMap();
export function buildGroundedShelf(ctx){
 const {shelf,batch,layout,page,ordered,shelfBook,ornament,persist,message,rerender}=ctx;
 layout.placements||={};shelf.dataset.structure=layout.structure||'traditional';for(const key of ['lighting','lightTone','backing','spacing'])shelf.dataset[key]=layout[key]||({lighting:'spot',lightTone:'warm',backing:'wood',spacing:'comfortable'}[key]);shelf.style.setProperty('--light-level',(layout.lightLevel??65)/100);
 const fullWidth=shelf.clientWidth||Math.max(260,innerWidth-(innerWidth>700?300:30));
 const width=Math.max(180,fullWidth-24),structure=shelf.dataset.structure;
 const columns=structure==='cubby'?(width>=850?3:width>=570?2:1):structure==='staggered'?(width>=570?2:1):1;
 const usable=structure==='ladder'?width*.88:width,bayWidth=Math.max(140,(usable-(columns-1)*12)/columns-24);
 const units=[],placedDecor=new Set();let stack;
 const decor=page===0&&layout.decor?layout.decorations:[];
 const addDecor=d=>{if(placedDecor.has(d.id))return;placedDecor.add(d.id);const node=ornament(d);node.dataset.placeId='decor:'+d.id;units.push({id:'decor:'+d.id,node,width:92,preferred:Math.max(0,d.row||0)});stack=null;};
 for(let index=0;index<batch.length;index++){
  for(const d of decor.filter(d=>d.before===batch[index].id||!d.before&&d.row===Math.floor(index/Math.max(1,Math.ceil(batch.length/3)))))addDecor(d);
  const item=batch[index],node=shelfBook(item);node.dataset.placeId=item.id;
  // Explicit horizontal stacks remain a unit so their books rest on each other.
  if(node.classList.contains('stack')&&!layout.placements[item.id]){
   if(!stack||stack.ids.length>=4){const wrap=document.createElement('div');wrap.className='room-book-stack';stack={id:item.id,ids:[],node:wrap,width:142};units.push(stack);}
   stack.node.append(node);stack.ids.push(item.id);
  }else{stack=null;units.push({id:item.id,node,width:node.classList.contains('front')?104:node.classList.contains('stack')?142:44});}
 }
 for(const d of decor)if(!units.some(u=>u.id==='decor:'+d.id))addDecor(d);
 const cells=[],createCell=(row,bay)=>{while(cells.length<=row*columns+bay)cells.push([]);return cells[row*columns+bay];};
 const fit=(entries,w,desired=0)=>{const blocked=entries.slice().sort((a,b)=>a.x-b.x);let x=Math.max(0,Math.min(bayWidth-w,desired));if(!blocked.some(b=>x<b.x+b.width+5&&x+w+5>b.x))return x;x=0;for(const b of blocked){if(x+w+5<=b.x)return x;x=Math.max(x,b.x+b.width+5);}return x+w<=bayWidth?x:null;};
 // Reserve requested locations before packing neighbours into the remaining gaps.
 const pinned=units.filter(u=>layout.placements[u.id]),automatic=units.filter(u=>!layout.placements[u.id]);
 for(const unit of [...pinned,...automatic]){
  const place=layout.placements[unit.id];let row=place?.row??0,bay=Math.min(columns-1,place?.bay??0),x=null;
  if(!place&&unit.preferred!==undefined)row=Math.min(2,unit.preferred);
  for(let attempts=0;attempts<400;attempts++){
   const cell=createCell(row,bay);x=fit(cell,unit.width,place?place.x*Math.max(0,bayWidth-unit.width):0);
   if(x!==null){cell.push({...unit,x,width:unit.width,row,bay});break;}
   bay++;if(bay===columns){bay=0;row++;}
  }
 }
 const tiers=layout.tiers||5,rowCount=Math.max(tiers,Math.ceil(cells.length/columns)),caseCount=Math.ceil(rowCount/tiers),paddedRows=caseCount*tiers;
 let active=null,touch=null,suppressUntil=0;
 const place=(id,bay,clientX)=>{
  if(!id||!bay)return;const rect=bay.getBoundingClientRect(),unit=units.find(u=>u.id===id||u.ids?.includes(id));if(!unit)return;
  const target=bay.querySelector('[data-place-id]:hover');
  if(!id.startsWith('decor:')){const ids=ordered().map(b=>b.id).filter(x=>x!==id),before=target?.dataset.placeId,index=ids.indexOf(before);ids.splice(index<0?ids.length:index,0,id);layout.order=ids;}
  const actualWidth=Number(bay.dataset.capacity),x=Math.max(0,Math.min(1,(clientX-rect.left-12-unit.width/2)/Math.max(1,actualWidth-unit.width)));
  layout.placements[id]={row:Number(bay.dataset.row),bay:Number(bay.dataset.bay),x};
  if(id.startsWith('decor:')){const d=layout.decorations.find(d=>'decor:'+d.id===id);if(d){d.before=target?.dataset.id;d.row=Number(bay.dataset.row);}}
  if(persist()){message('Placement saved. Items stay on the shelf surface.');rerender();}
 };
 const bind=node=>{
  const id=node.dataset.placeId;if(!id)return;
  node.addEventListener('dragstart',()=>{active=id;shelf.classList.add('arranging');});
  node.addEventListener('dragend',()=>{active=null;shelf.classList.remove('arranging');});
  node.addEventListener('click',e=>{if(Date.now()<suppressUntil){e.preventDefault();e.stopImmediatePropagation();}},true);
  node.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;touch={id,x:e.clientX,y:e.clientY,node,moved:false};try{node.setPointerCapture(e.pointerId);}catch{/* Older touch engines may not support capture. */}});
  node.addEventListener('pointermove',e=>{if(!touch||touch.node!==node)return;if(!touch.moved&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)<8)return;e.preventDefault();touch.moved=true;node.classList.add('touch-arranging');node.style.setProperty('--drag-x',(e.clientX-touch.x)+'px');node.style.setProperty('--drag-y',(e.clientY-touch.y)+'px');});
  node.addEventListener('pointerup',e=>{if(!touch||touch.node!==node)return;const moved=touch.moved;touch=null;node.classList.remove('touch-arranging');if(moved){suppressUntil=Date.now()+600;node.style.pointerEvents='none';const bay=document.elementFromPoint(e.clientX,e.clientY)?.closest('.room-shelf-bay');node.style.pointerEvents='';place(id,bay,e.clientX);}});
  node.addEventListener('pointercancel',()=>{touch=null;node.classList.remove('touch-arranging');});
  node.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const bay=node.closest('.room-shelf-bay'),p=layout.placements[id]||{row:Number(bay.dataset.row),bay:Number(bay.dataset.bay),x:Math.max(0,(parseFloat(node.style.left)||0)/Math.max(1,bayWidth-node.offsetWidth))};layout.placements[id]={row:Math.max(0,Math.min(40,p.row+(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0))),bay:p.bay,x:Math.max(0,Math.min(1,p.x+(e.key==='ArrowRight'?.08:e.key==='ArrowLeft'?-.08:0)))};if(persist()){rerender();shelf.querySelector('[data-place-id="'+CSS.escape(id)+'"]')?.focus({preventScroll:true});}});
 };
 let cabinet;for(let row=0;row<paddedRows;row++){if(row%tiers===0){cabinet=document.createElement('section');cabinet.className='room-case';cabinet.setAttribute('aria-label','Bookcase '+(Math.floor(row/tiers)+1)+' of '+caseCount);if(caseCount>1){const label=document.createElement('p');label.className='room-case-label';label.textContent='Bookcase '+(Math.floor(row/tiers)+1)+' of '+caseCount;shelf.append(label);}shelf.append(cabinet);}
  const line=document.createElement('div');line.className='room-shelf-row';line.style.setProperty('--shelf-columns',columns);
  for(let bay=0;bay<columns;bay++){
   const cell=document.createElement('div');cell.className='room-shelf-bay';cell.dataset.row=row;cell.dataset.bay=bay;cell.dataset.capacity=bayWidth;cell.style.setProperty('--bay-glow',Math.min(220,bayWidth)+'px');const light=document.createElement('span');light.className='room-shelf-light';light.setAttribute('aria-hidden','true');cell.append(light);
   cell.addEventListener('dragover',e=>{e.preventDefault();cell.classList.add('drop-surface');});cell.addEventListener('dragleave',()=>cell.classList.remove('drop-surface'));
   cell.addEventListener('drop',e=>{e.preventDefault();e.stopImmediatePropagation();const id=active||e.dataTransfer.getData('text/plain');place(id,cell,e.clientX);},true);
   for(const unit of (cells[row*columns+bay]||[]).sort((a,b)=>a.x-b.x)){unit.node.style.left=unit.x+'px';unit.node.style.setProperty('--unit-width',unit.width+'px');cell.append(unit.node);if(unit.ids)for(const node of unit.node.children)bind(node);else bind(unit.node);}
   line.append(cell);
  }cabinet.append(line);
 }
 if(!watchers.has(shelf)){let old=fullWidth,timer;const observer=new ResizeObserver(entries=>{const w=entries[0].contentRect.width;if(w<100||Math.abs(w-old)<3)return;old=w;clearTimeout(timer);timer=setTimeout(rerender,100);});observer.observe(shelf);watchers.set(shelf,observer);}
}
