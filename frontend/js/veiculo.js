(async function initVehiclePage() {
  const container = document.getElementById("vehiclePage");
  const imageModal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");
  const closeModal = document.getElementById("closeModal");

  if (!container) return;

  function getVehicleIdFromURL() {
    const byQuery = Number(new URLSearchParams(window.location.search).get("id"));
    if (Number.isInteger(byQuery) && byQuery > 0) return byQuery;

    const match = window.location.pathname.match(/\/veiculo\/(\d+)/);
    if (match) return Number(match[1]);

    return null;
  }

  function openModal(src, alt) {
    if (!imageModal || !modalImage) return;
    modalImage.src = src;
    modalImage.alt = alt;
    imageModal.classList.add("open");
    imageModal.setAttribute("aria-hidden", "false");
  }

  function closeImageModal() {
    if (!imageModal || !modalImage) return;
    imageModal.classList.remove("open");
    imageModal.setAttribute("aria-hidden", "true");
    modalImage.src = "";
  }

  if (closeModal) closeModal.addEventListener("click", closeImageModal);
  if (imageModal) {
    imageModal.addEventListener("click", (event) => {
      if (event.target === imageModal) closeImageModal();
    });
  }

  const vehicleId = getVehicleIdFromURL();
  if (!vehicleId) {
    container.innerHTML = '<p class="loading">ID do veiculo invalido.</p>';
    return;
  }

  try {
    const response = await AppAPI.request(`/api/vehicles/${vehicleId}`);
    const vehicle = response.vehicle;
    const similar = response.similar || [];

    const photos = (vehicle.fotos || []).length > 0 ? vehicle.fotos : ["/images/placeholder.svg"];
    const primaryImage = photos[0];

    container.innerHTML = `
      <div class="section-header">
        <div>
          <h1>${AppAPI.escapeHtml(vehicle.marca)} ${AppAPI.escapeHtml(vehicle.modelo)}</h1>
          <p class="muted">${vehicle.ano} - ${vehicle.combustivel} - ${vehicle.cambio}</p>
        </div>
        <p class="price">${AppAPI.formatCurrency(vehicle.preco)}</p>
      </div>

      <div class="vehicle-layout">
        <section>
          <div class="gallery-main">
            <img id="vehicleMainImage" src="${AppAPI.escapeHtml(primaryImage)}" alt="${AppAPI.escapeHtml(vehicle.marca)} ${AppAPI.escapeHtml(vehicle.modelo)}" />
          </div>
          <div class="gallery-thumbs" id="galleryThumbs">
            ${photos
              .map(
                (photo, index) =>
                  `<img src="${AppAPI.escapeHtml(photo)}" alt="Foto ${index + 1}" data-src="${AppAPI.escapeHtml(photo)}" loading="lazy" />`
              )
              .join("")}
          </div>

          <article class="info-card" style="margin-top: 1rem;">
            <h2>Descricao</h2>
            <p>${AppAPI.escapeHtml(vehicle.descricao || "Sem descricao cadastrada.")}</p>
          </article>
        </section>

        <aside>
          <article class="info-card">
            <h2>Especificacoes tecnicas</h2>
            <div class="specs">
              <div><span>Marca</span><strong>${AppAPI.escapeHtml(vehicle.marca)}</strong></div>
              <div><span>Modelo</span><strong>${AppAPI.escapeHtml(vehicle.modelo)}</strong></div>
              <div><span>Ano</span><strong>${vehicle.ano}</strong></div>
              <div><span>Quilometragem</span><strong>${Number(vehicle.quilometragem || 0).toLocaleString("pt-BR")} km</strong></div>
              <div><span>Combustivel</span><strong>${AppAPI.escapeHtml(vehicle.combustivel)}</strong></div>
              <div><span>Cambio</span><strong>${AppAPI.escapeHtml(vehicle.cambio)}</strong></div>
              <div><span>Cor</span><strong>${AppAPI.escapeHtml(vehicle.cor || "-")}</strong></div>
              <div><span>Status</span><strong>${AppAPI.escapeHtml(vehicle.status)}</strong></div>
            </div>
          </article>

          <form id="interestForm" class="contact-form" style="margin-top: 1rem;">
            <h3>Tenho interesse neste veiculo</h3>
            <input type="hidden" name="veiculo_id" value="${vehicle.id}" />
            <label>
              Nome
              <input type="text" name="nome" required />
            </label>
            <label>
              Email
              <input type="email" name="email" required />
            </label>
            <label>
              Telefone
              <input type="text" name="telefone" />
            </label>
            <label>
              Mensagem
              <textarea name="mensagem" rows="4" required>Ola, tenho interesse no ${AppAPI.escapeHtml(vehicle.marca)} ${AppAPI.escapeHtml(vehicle.modelo)} (${vehicle.ano}).</textarea>
            </label>
            <button class="btn btn-primary" type="submit">Enviar interesse</button>
            <p id="interestFeedback" class="feedback"></p>
          </form>
        </aside>
      </div>

      <section class="similar-grid">
        <div class="section-header">
          <h2>Veiculos similares</h2>
        </div>
        <div class="grid cards-grid">
          ${
            similar.length > 0
              ? similar.map(AppAPI.vehicleCardTemplate).join("")
              : '<p class="loading">Nenhum veiculo similar encontrado.</p>'
          }
        </div>
      </section>
    `;

    const mainImage = document.getElementById("vehicleMainImage");
    const thumbs = document.querySelectorAll("#galleryThumbs img");
    const interestForm = document.getElementById("interestForm");
    const interestFeedback = document.getElementById("interestFeedback");

    if (mainImage) {
      mainImage.addEventListener("click", () => {
        openModal(mainImage.src, mainImage.alt);
      });
    }

    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const nextSrc = thumb.dataset.src;
        if (!mainImage || !nextSrc) return;
        mainImage.src = nextSrc;
      });
    });

    if (interestForm) {
      interestForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const payload = Object.fromEntries(new FormData(interestForm).entries());

        interestFeedback.textContent = "Enviando...";
        interestFeedback.className = "feedback";

        try {
          const result = await AppAPI.request("/api/contact", {
            method: "POST",
            body: payload
          });
          interestFeedback.textContent = result.message;
          interestFeedback.className = "feedback success";
          interestForm.reset();
        } catch (error) {
          interestFeedback.textContent = error.message;
          interestFeedback.className = "feedback error";
        }
      });
    }
  } catch (error) {
    container.innerHTML = `<p class="loading">Erro ao carregar detalhes: ${AppAPI.escapeHtml(error.message)}</p>`;
  }
})();
