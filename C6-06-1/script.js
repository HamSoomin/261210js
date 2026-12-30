const menu = document.querySelector(".menu-container");
const magicLine = document.querySelector(".magic-line");
const menuItems = document.querySelectorAll(".menu a");

function moveMagicLine(target) {
  const targetRect = target.getBoundingClientRect();
  const menuRect = menu.getBoundingClientRect();

  const left = targetRect.left - menuRect.left;
  const width = targetRect.width;

  magicLine.style.left = left + "px";
  magicLine.style.width = width + "px";
}
menuItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    moveMagicLine(item);
  });
});

moveMagicLine(menuItems[0]);