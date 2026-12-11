
// Устаревшие способы найти элементы
// const el1 = document.getElementById('modal-info');
// const el2 = document.getElementsByClassName('button');
// const el3 = document.getElementsByTagName('div');

// Современные способы найти элементы
// const el4 = document.querySelector('button');
// const el5 = document.querySelectorAll('.button');



const dialogElements = {
  openButtons: document.querySelectorAll('.button[data-modal-open]'),
  windows: document.querySelectorAll('.modal[aria-modal="true"]'),
}

dialogElements.windows.forEach((dialog) => {
  const closeDialogBtns = dialog.querySelectorAll('*[data-modal-close]')
  closeDialogBtns.forEach((closeBtn) => {
    closeBtn.addEventListener('click', () => {
      dialog.setAttribute('inert', '')
      dialog.setAttribute('aria-hidden', true)
    })
  })
});

dialogElements.openButtons.forEach((btn) => {
  btn.addEventListener('click', (event) => {
    const element = event.target;
    const modalAttribute = element.getAttribute('data-modal-open');
    const dialogElemnt = document.querySelector(`#${modalAttribute}`)

    dialogElemnt.setAttribute('aria-hidden', false)
    dialogElemnt.removeAttribute('inert')
  })
});

const accordionsElements = document.querySelectorAll('.accordion');

accordionsElements.forEach((accordion) => {
  const triggerButtons = accordion.querySelectorAll('*[data-accordion-trigger]');

  triggerButtons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      const element = event.target;
      const panel = element.getAttribute('aria-controls');
      const isExpanded = element.getAttribute('aria-expanded') === 'true';

      const panelElement = document.querySelector(`#${panel}`);
      const parent = panelElement.closest('.accordion__item');

      element.setAttribute('aria-expanded', !isExpanded);
      panelElement.setAttribute('aria-hidden', !isExpanded);

      if (!isExpanded) {
        panelElement.removeAttribute('inert')
        parent.classList.add('accordion__item--active')
      } else {
        panelElement.setAttribute('inert', '')
        parent.classList.remove('accordion__item--active')
      }
    })
  })

})