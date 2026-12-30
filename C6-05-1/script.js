const btnOpen = document.querySelector('#menu-open');
const btnClose = document.querySelector('#menu-close');
const menuPanel = document.querySelector('.menu-container');

btnOpen.addEventListener('click', () => {
  menuPanel.classList.add('panel-open');
});

btnClose.addEventListener('click', () => {
  menuPanel.classList.remove('panel-open');
});