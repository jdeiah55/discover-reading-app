'use strict';
(() => {
 const show=message=>{const node=document.getElementById('import-status');if(node)node.textContent=message;};
 const input=document.getElementById('pdf-files');if(input)input.disabled=true;
 show('Opening your reading room…');
 const slow=setTimeout(()=>show('The reading room is taking longer to load. Check your connection, then refresh if this message remains.'),15000);
 const version=new URL(document.currentScript.src).searchParams.get('v')||'23787cf57539';
 import('./reader.js?v='+encodeURIComponent(version)).then(()=>{clearTimeout(slow);}).catch(error=>{clearTimeout(slow);show('The reading room could not start. Refresh this page in an up-to-date browser. Details: '+(error.message||'A reader component could not load.'));});
 window.addEventListener('unhandledrejection',event=>{const message='That action could not finish: '+(event.reason?.message||String(event.reason));const target=document.getElementById('reader-view')?.hidden?'import-status':'reader-status';const node=document.getElementById(target);if(node)node.textContent=message;});
})();
