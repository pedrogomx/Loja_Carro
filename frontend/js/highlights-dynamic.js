(function mountDynamicHighlights() {
  const section = document.getElementById("destaques");
  if (!section) return;

  const track =
    section.querySelector('div[style*="scrollbar-width"]') ||
    section.querySelector(".overflow-x-auto");
  if (!track) return;

  const WHATSAPP = "https://wa.me/message/QSEGW3XPRFXXP1";
  const PLACEHOLDER =
    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200&auto=format&fit=crop";

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formatCurrency(value) {
    return Number(value || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  function formatKm(value) {
    return `${Number(value || 0).toLocaleString("pt-BR")} km`;
  }

  function cardTemplate(vehicle) {
    const image =
      Array.isArray(vehicle.fotos) && vehicle.fotos.length > 0
        ? vehicle.fotos[0]
        : PLACEHOLDER;

    const interestMessage = encodeURIComponent(
      `Olá! Tenho interesse no ${vehicle.marca} ${vehicle.modelo} (${vehicle.ano}) - código ${vehicle.id}.`
    );

    return `
      <article class="min-w-[17.5rem] sm:min-w-[20rem] md:min-w-[25rem] w-full md:w-[25rem] h-[31rem] sm:h-[34rem] relative rounded-[1.5rem] md:rounded-[2rem] overflow-hidden group shrink-0 snap-center">
        <img src="${escapeHtml(image)}" alt="${escapeHtml(vehicle.marca)} ${escapeHtml(vehicle.modelo)}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" loading="lazy">
        <div class="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent"></div>

        <div class="absolute top-5 md:top-6 left-5 md:left-6 right-5 md:right-6 flex justify-between items-center z-10">
          <span class="rounded-full px-3 md:px-4 py-1.5 text-xs font-medium tracking-wider uppercase border border-white/10 bg-white/5" style="backdrop-filter: blur(12px);">
            Em destaque
          </span>
          <a href="/veiculo/${vehicle.id}" class="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" style="backdrop-filter: blur(12px);" aria-label="Ver detalhes de ${escapeHtml(vehicle.marca)} ${escapeHtml(vehicle.modelo)}">
            <iconify-icon icon="solar:arrow-right-up-linear" width="16" height="16" style="--svg-stroke-width: 1.5;"></iconify-icon>
          </a>
        </div>

        <div class="absolute bottom-5 md:bottom-6 left-5 md:left-6 right-5 md:right-6 z-10 flex flex-col">
          <h3 class="text-2xl md:text-3xl font-medium tracking-tight mb-4">${escapeHtml(vehicle.marca)} ${escapeHtml(vehicle.modelo)}</h3>

          <div class="rounded-[1.25rem] md:rounded-[1.5rem] p-4 flex flex-col gap-4 border border-white/10 bg-black/35" style="backdrop-filter: blur(14px);">
            <div class="flex justify-between items-center pb-3 border-b border-white/10">
              <span class="text-xs text-white/60 font-light">Valor sugerido</span>
              <span class="text-base md:text-lg font-medium tracking-tight text-accent">${formatCurrency(vehicle.preco)}</span>
            </div>

            <div class="grid grid-cols-2 gap-3 text-xs font-light text-white/80">
              <div class="flex items-center gap-2">
                <iconify-icon icon="solar:calendar-linear" width="16" height="16" style="--svg-stroke-width: 1.5;"></iconify-icon>
                <span>${escapeHtml(vehicle.ano)}</span>
              </div>
              <div class="flex items-center gap-2">
                <iconify-icon icon="solar:transmission-circle-linear" width="16" height="16" style="--svg-stroke-width: 1.5;"></iconify-icon>
                <span>${escapeHtml(vehicle.cambio || "-")}</span>
              </div>
              <div class="flex items-center gap-2">
                <iconify-icon icon="solar:routing-2-linear" width="16" height="16" style="--svg-stroke-width: 1.5;"></iconify-icon>
                <span>${formatKm(vehicle.quilometragem)}</span>
              </div>
              <div class="flex items-center gap-2">
                <iconify-icon icon="solar:gas-station-linear" width="16" height="16" style="--svg-stroke-width: 1.5;"></iconify-icon>
                <span>${escapeHtml(vehicle.combustivel || "-")}</span>
              </div>
            </div>

            <a href="${WHATSAPP}?text=${interestMessage}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-light hover:bg-white/10 transition-colors">
              <span>Tenho interesse</span>
              <div class="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center">
                <iconify-icon icon="solar:arrow-right-linear" width="16" height="16" style="--svg-stroke-width: 1.5;"></iconify-icon>
              </div>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  async function fetchHighlights() {
    const candidates = [
      "/api/vehicles/highlights?limit=12",
      "/api/index?resource=vehicles&status=disponivel&destaque=true&limit=12&page=1"
    ];

    for (const url of candidates) {
      try {
        const response = await fetch(url);
        const json = await response.json();
        if (response.ok && json.success && Array.isArray(json.vehicles)) {
          return json.vehicles;
        }
      } catch (_) {
        // tenta próximo endpoint
      }
    }

    return null;
  }

  function renderEmptyMessage() {
    track.innerHTML = `
      <div class="w-full px-4 sm:px-6 md:px-12">
        <div class="rounded-[1.25rem] md:rounded-[1.5rem] border border-white/10 bg-white/5 p-6 text-sm text-white/75">
          Nenhum veículo em destaque no momento. Marque um carro como destaque no painel para ele aparecer aqui.
        </div>
      </div>
    `;
  }

  async function loadHighlights() {
    track.innerHTML = `
      <div class="w-full px-4 sm:px-6 md:px-12">
        <div class="rounded-[1.25rem] md:rounded-[1.5rem] border border-white/10 bg-white/5 p-6 text-sm text-white/75">
          Carregando destaques do estoque...
        </div>
      </div>
    `;

    const vehicles = await fetchHighlights();
    if (!Array.isArray(vehicles)) {
      renderEmptyMessage();
      return;
    }

    const highlights = vehicles.filter(
      (vehicle) =>
        vehicle &&
        vehicle.status === "disponivel" &&
        (vehicle.destaque === true || vehicle.destaque === 1 || vehicle.destaque === "1")
    );

    if (highlights.length === 0) {
      renderEmptyMessage();
      return;
    }

    track.innerHTML = highlights.map(cardTemplate).join("");
  }

  loadHighlights();
})();
