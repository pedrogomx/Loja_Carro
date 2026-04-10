(async function initHomePage() {
  const slider = document.getElementById("heroSlider");
  const dotsContainer = document.getElementById("sliderDots");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const featuredVehicles = document.getElementById("featuredVehicles");
  const availableCount = document.getElementById("availableCount");
  const quickSearchForm = document.getElementById("quickSearchForm");
  const homeContactForm = document.getElementById("homeContactForm");
  const homeContactFeedback = document.getElementById("homeContactFeedback");

  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll(".slide"));
  let currentIndex = 0;
  let timerId;

  function renderSlider() {
    slides.forEach((slide, index) => {
      slide.classList.toggle("active", index === currentIndex);
    });

    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll("button");
      dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentIndex);
      });
    }
  }

  function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = "";
    slides.forEach((_, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", `Ir para slide ${index + 1}`);
      button.addEventListener("click", () => {
        currentIndex = index;
        renderSlider();
        resetTimer();
      });
      dotsContainer.appendChild(button);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    renderSlider();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    renderSlider();
  }

  function resetTimer() {
    clearInterval(timerId);
    timerId = setInterval(nextSlide, 5500);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      nextSlide();
      resetTimer();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      prevSlide();
      resetTimer();
    });
  }

  createDots();
  renderSlider();
  resetTimer();

  if (quickSearchForm) {
    quickSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(quickSearchForm);
      const params = new URLSearchParams();

      for (const [key, value] of formData.entries()) {
        if (String(value).trim()) params.set(key, String(value).trim());
      }

      window.location.href = `/catalogo?${params.toString()}`;
    });
  }

  try {
    const highlights = await AppAPI.request("/api/vehicles/highlights?limit=6");
    const list = highlights.vehicles || [];

    const stats = await AppAPI.request("/api/vehicles?status=disponivel&limit=1&page=1");
    availableCount.textContent = Number(stats.availableCount || 0).toLocaleString("pt-BR");

    if (list.length === 0) {
      featuredVehicles.innerHTML = '<p class="loading">Nenhum destaque no momento.</p>';
      return;
    }

    featuredVehicles.innerHTML = list.map(AppAPI.vehicleCardTemplate).join("");
  } catch (error) {
    featuredVehicles.innerHTML = `<p class="loading">Não foi possível carregar destaques: ${AppAPI.escapeHtml(error.message)}</p>`;
  }

  if (homeContactForm) {
    homeContactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(homeContactForm);
      const payload = Object.fromEntries(formData.entries());

      if (String(payload.mensagem || "").trim().length < 10) {
        homeContactFeedback.textContent = "A mensagem deve ter pelo menos 10 caracteres.";
        homeContactFeedback.className = "feedback error";
        return;
      }

      homeContactFeedback.textContent = "Enviando...";
      homeContactFeedback.className = "feedback";

      try {
        const response = await AppAPI.request("/api/contact", {
          method: "POST",
          body: payload
        });
        homeContactFeedback.textContent = response.message;
        homeContactFeedback.className = "feedback success";
        homeContactForm.reset();
      } catch (error) {
        homeContactFeedback.textContent = error.message;
        homeContactFeedback.className = "feedback error";
      }
    });
  }
})();
