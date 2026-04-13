const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navMenu = document.getElementById("navMenu");
const yearSlot = document.getElementById("year");

if (mobileMenuBtn && navMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navMenu.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.tagName === "A") {
      navMenu.classList.remove("open");
    }
  });
}

if (yearSlot) {
  yearSlot.textContent = new Date().getFullYear();
}

function mountFloatingWhatsAppButton() {
  if (document.querySelector(".floating-whatsapp")) return;
  if (window.location.pathname.startsWith("/painel")) return;

  const button = document.createElement("a");
  button.className = "floating-whatsapp";
  button.href = "https://wa.me/557935121645";
  button.target = "_blank";
  button.rel = "noopener";
  button.setAttribute("aria-label", "Falar com a Atlantic no WhatsApp");
  button.textContent = "WhatsApp";

  document.body.appendChild(button);
}

mountFloatingWhatsAppButton();
