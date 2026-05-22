// Menu data structure
var menuLinks = [
  { text: 'about', href: '/about' },
  { text: 'catalog', href: '/catalog' },
  { text: 'orders', href: '/orders' },
  { text: 'account', href: '/account' },
];
// Part 1: Setting Up the Project

let mainEl = document.querySelector("main");
mainEl.style.backgroundColor = "var(--main-bg)";
mainEl.innerHTML = "<h1>DOM Manipulation</h1>";
mainEl.classList.add("flex-ctr");
// Part 2: Creating a Menu Bar
let topMenuEl = document.querySelector("#top-menu");
topMenuEl.style.height = "100%";
topMenuEl.style.backgroundColor = "var(--top-menu-bg)";
topMenuEl.classList.add("flex-around");
// Part 3: Adding Menu Buttons

menuLinks.forEach(function(link) {
  let aEl = document.createElement('a');
  aEl.setAttribute('href', link.href);
  aEl.textContent = link.text;
  topMenuEl.appendChild(aEl);
});
