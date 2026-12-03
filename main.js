// Open and close the menu on small screens
const button = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");

button.addEventListener("click", function () {
  const isOpen = links.classList.toggle("open");
  button.setAttribute("aria-expanded", isOpen);
});

// Keep the footer year current
document.querySelectorAll(".year").forEach(function (item) {
  item.textContent = new Date().getFullYear();
});
