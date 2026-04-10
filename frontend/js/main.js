const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navMenu = document.getElementById("navMenu");
const yearSlot = document.getElementById("year");

if (mobileMenuBtn && navMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

if (yearSlot) {
  yearSlot.textContent = new Date().getFullYear();
}
