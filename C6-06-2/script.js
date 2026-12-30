const header = document.querySelector("#header");
const menuContainer = document.querySelector(".menu-container");
const magicLine = document.querySelector(".magic-line");
const menuLinks = document.querySelectorAll(".menu a"); 
const scrollPoints = document.querySelectorAll(".scroll-point");


let sectionOffsets = [];
const headerHeight = header.offsetHeight; 

const updateSectionOffsets = () => {
  sectionOffsets = [];
  scrollPoints.forEach((section) => {
    const offset = section.offsetTop - headerHeight - 100;
    sectionOffsets.push(offset);
  });
}

function setCurrentMenu() {
  const scroll = window.pageYOffset;
  let currentIndex = 0;
  for (let i = 0; i < sectionOffsets.length; i++) {
    const nextOffset = sectionOffsets[i + 1] || Number.MAX_SAFE_INTEGER;
    if (scroll >= sectionOffsets[i] && scroll < nextOffset) {
      currentIndex = i;
      break;
    }
  }
  moveMagicLine(menuLinks[currentIndex]);
}

  const targetRect = targetLink.getBoundingClientRect();
  const menuRect = menuContainer.getBoundingClientRect();
  const left = targetRect.left - menuRect.left;
  const width = targetRect.width;
  magicLine.style.left = left + "px";
  magicLine.style.width = width + "px";
}

window.addEventListener("resize", () => {
  updateSectionOffsets();
  setCurrentMenu();
});

window.addEventListener("scroll", () => {
  setCurrentMenu();
});

window.addEventListener("load", () => {
  updateSectionOffsets();
  setCurrentMenu(); // 初期表示で正しい位置にラインを表示
});