const btnOpen = document.querySelector('#menu-open');
const btnClose = document.querySelector('#menu-close');
const menuPanel = document.querySelector('.menu-container');
const menuItems = document.querySelectorAll('.menu li');

btnOpen.addEventListener('click', () => {
  menuPanel.classList.add('panel-open');
  
  menuItems.forEach((menuItem, index) => {
    menuItem.animate(
      {
        opacity: [0, 1],
        translate: ['2rem', 0],
      },
      {
        duration: 800,
        delay: 300 * index,
        fill: 'forwards',
      }
    );
  });
});

btnClose.addEventListener('click', () => {
  menuPanel.classList.remove('panel-open');
  menuItems.forEach((menuItem) => {
    menuItem.animate(
      {
        opacity: [1, 0]
      }, 
      {
        duration: 200,
        fill: 'forwards',
      });
  });
});