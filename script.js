// Your code here.
const container = document.querySelector(".items");
const items = document.querySelectorAll(".item");

let selectedItem = null;
let offsetX = 0;
let offsetY = 0;

items.forEach((item) => {
  item.addEventListener("mousedown", (event) => {
    selectedItem = item;

    const itemRect = item.getBoundingClientRect();

    offsetX = event.clientX - itemRect.left;
    offsetY = event.clientY - itemRect.top;

    item.style.position = "absolute";
    item.style.zIndex = "1000";

    const containerRect = container.getBoundingClientRect();

    item.style.left = `${itemRect.left - containerRect.left + container.scrollLeft}px`;
    item.style.top = `${itemRect.top - containerRect.top}px`;

    container.classList.add("active");
  });
});

document.addEventListener("mousemove", (event) => {
  if (!selectedItem) return;

  const containerRect = container.getBoundingClientRect();

  let x = event.clientX - containerRect.left + container.scrollLeft - offsetX;
  let y = event.clientY - containerRect.top - offsetY;

  const maxX = container.scrollWidth - selectedItem.offsetWidth;
  const maxY = container.clientHeight - selectedItem.offsetHeight;

  x = Math.max(0, Math.min(x, maxX));
  y = Math.max(0, Math.min(y, maxY));

  selectedItem.style.left = `${x}px`;
  selectedItem.style.top = `${y}px`;
});

document.addEventListener("mouseup", () => {
  if (!selectedItem) return;

  selectedItem.style.zIndex = "1";

  selectedItem = null;
  container.classList.remove("active");
});