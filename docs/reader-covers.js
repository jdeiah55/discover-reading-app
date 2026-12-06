// Covers come from the imported file or the reader's choice, never title searches.
export async function imageThumbnail(blob){
 const url=URL.createObjectURL(blob),image=new Image();
 try{await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(Error('This cover image could not be read. Choose a JPEG, PNG or WebP image.'));image.src=url;});if(!image.naturalWidth||!image.naturalHeight)throw Error('The cover image has no usable dimensions.');
  const scale=Math.min(1,420/image.naturalWidth,640/image.naturalHeight),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));const context=canvas.getContext('2d');context.fillStyle='#f4ecd9';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(image,0,0,canvas.width,canvas.height);return await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(Error('The cover could not be saved.')),'image/jpeg',.88));
 }finally{URL.revokeObjectURL(url);}
}
export async function pdfThumbnail(pdf,pageNumber=1){
 const page=await pdf.getPage(pageNumber),base=page.getViewport({scale:1}),viewport=page.getViewport({scale:Math.min(420/base.width,640/base.height)}),canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);await page.render({canvasContext:canvas.getContext('2d'),viewport,background:'rgb(255,255,255)'}).promise;const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(Error('The page preview could not be saved.')),'image/jpeg',.88));page.cleanup();return {blob,source:'pdf-page',page:pageNumber};
}
export async function epubThumbnail(epub){
 const url=await epub.coverUrl();if(!url)return null;
 if(!/^(blob:|data:image\/)/i.test(url))throw Error('The embedded cover is not available locally. Choose your own image instead.');
 const response=await fetch(url);if(!response.ok)throw Error('The embedded cover could not be opened.');return {blob:await imageThumbnail(await response.blob()),source:'epub-embedded'};
}
export function coverDescription(cover){return cover?.source==='epub-embedded'?'Embedded EPUB cover':cover?.source==='pdf-page'?'PDF preview · page '+cover.page:cover?.source==='custom-image'?'Your chosen cover':'Discover jacket';}
