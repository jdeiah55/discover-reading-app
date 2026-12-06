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
})();
