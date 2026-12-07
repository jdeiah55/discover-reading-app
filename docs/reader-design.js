'use strict';
(() => {
  // Mirror the existing controls; the reader remains responsible for rendering,
  // persistence, format differences and navigation.
  for (const id of ['reader-theme', 'reader-mode']) {
    const select = document.getElementById(id);
    const label = select.parentElement;
    const group = document.createElement('div');
    group.className = 'reader-segments';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', id === 'reader-theme' ? 'Appearance' : 'Reading mode');
    const buttons = [...select.options].map(option => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.value = option.value;
      button.onclick = () => {
        if (select.disabled || select.value === option.value) return;
        select.value = option.value;
        select.dispatchEvent(new Event('change', {bubbles: true}));
      };
      group.append(button);
      return button;
    });
    const sync = () => buttons.forEach((button, index) => {
      button.textContent = select.options[index].textContent;
      button.disabled = select.disabled;
      button.setAttribute('aria-pressed', String(button.dataset.value === select.value));
    });
    label.classList.add('reader-native-choice');
    label.after(group);
    select.addEventListener('change', sync);
    new MutationObserver(sync).observe(select, {subtree: true, childList: true, characterData: true, attributes: true});
    new MutationObserver(sync).observe(document.body, {attributes: true, attributeFilter: ['data-theme']});
    sync();
  }
  const heading = document.querySelector('#notes-panel h2');
  const close = document.createElement('button');
  close.type = 'button'; close.className = 'reader-close-notes';
  close.textContent = '×'; close.setAttribute('aria-label', 'Close reading notes');
  close.onclick = () => document.getElementById('show-notes').click();
  heading.append(close);
  const fullscreen=document.createElement('button');fullscreen.id='reader-fullscreen';fullscreen.type='button';fullscreen.textContent='Full screen';
  document.querySelector('.reader-header-actions').prepend(fullscreen);
  const syncFullscreen=()=>{const active=Boolean(document.fullscreenElement)||document.body.classList.contains('reader-focus');fullscreen.setAttribute('aria-pressed',String(active));fullscreen.textContent=active?'Exit full screen':'Full screen';};
  fullscreen.onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();document.body.classList.remove('reader-focus');}else if(document.body.classList.contains('reader-focus'))document.body.classList.remove('reader-focus');else{document.body.classList.add('reader-focus');document.body.classList.remove('reader-controls-visible');try{await document.documentElement.requestFullscreen();}catch{/* Focus layout also works where browser full screen is unavailable. */}}syncFullscreen();};
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)document.body.classList.remove('reader-focus');syncFullscreen();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.fullscreenElement){document.body.classList.remove('reader-focus');syncFullscreen();}});syncFullscreen();
  const stage=document.getElementById('reading-stage');let press=null;document.addEventListener('reader-surface-tap',()=>{if(document.body.classList.contains('reader-focus'))document.body.classList.toggle('reader-controls-visible');});
  stage.addEventListener('pointerdown',e=>{if(!e.target.closest('.page-drag-edge,.note-pin,a[ref=epubjs-mk]')&&e.isPrimary)press={x:e.clientX,y:e.clientY,time:Date.now()};else press=null;});
  stage.addEventListener('pointerup',e=>{if(!press)return;const start=press;press=null;if(!document.body.classList.contains('reader-focus')||Math.hypot(e.clientX-start.x,e.clientY-start.y)>8||Date.now()-start.time>350||!getSelection()?.isCollapsed)return;document.body.classList.toggle('reader-controls-visible');});
  stage.addEventListener('pointercancel',()=>press=null);
  document.addEventListener('keydown',e=>{if(e.key==='Tab'&&document.body.classList.contains('reader-focus'))document.body.classList.add('reader-controls-visible');});
})();
