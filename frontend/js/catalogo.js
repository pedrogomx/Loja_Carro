(async function initCatalogPage() {
  const filtersForm = document.getElementById("filtersForm");
  const resetFiltersBtn = document.getElementById("resetFilters");
  const catalogGrid = document.getElementById("catalogGrid");
  const pagination = document.getElementById("pagination");
  const resultsCount = document.getElementById("resultsCount");
  const catalogStatus = document.getElementById("catalogStatus");

  if (!filtersForm || !catalogGrid) return;

  const state = {
    page: 1,
    limit: 12
  };

  function syncFormWithURL() {
    const params = new URLSearchParams(window.location.search);
    const entries = Array.from(filtersForm.elements);

    entries.forEach((field) => {
      if (!field.name) return;
      const value = params.get(field.name);
      if (value !== null) field.value = value;
    });

    const pageParam = Number(params.get("page"));
    state.page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;
  }

  function formToQuery() {
    const formData = new FormData(filtersForm);
    const params = new URLSearchParams();
    params.set("status", "disponivel");
    params.set("page", String(state.page));
    params.set("limit", String(state.limit));

    for (const [key, value] of formData.entries()) {
      if (String(value).trim()) params.set(key, String(value).trim());
    }

    return params;
  }

  function renderPagination(meta) {
    if (!pagination) return;
    pagination.innerHTML = "";

    const totalPages = meta.totalPages || 1;
    if (totalPages <= 1) return;

    const start = Math.max(1, state.page - 2);
    const end = Math.min(totalPages, state.page + 2);

    for (let page = start; page <= end; page += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = String(page);
      button.classList.toggle("active", page === state.page);
      button.addEventListener("click", () => {
        state.page = page;
        loadCatalog();
      });
      pagination.appendChild(button);
    }
  }

  async function loadCatalog() {
    catalogStatus.textContent = "Carregando...";
    catalogGrid.innerHTML = '<p class="loading">Atualizando resultados...</p>';

    const params = formToQuery();
    const nextUrl = `/catalogo?${params.toString()}`;
    window.history.replaceState({}, "", nextUrl);

    try {
      const response = await AppAPI.request(`/api/vehicles?${params.toString()}`);
      const vehicles = response.vehicles || [];

      resultsCount.textContent = `${response.pagination.total} veículo(s) encontrado(s)`;
      catalogStatus.textContent = `Página ${response.pagination.page} de ${response.pagination.totalPages}`;

      if (vehicles.length === 0) {
        catalogGrid.innerHTML = '<p class="loading">Nenhum veículo encontrado com os filtros atuais.</p>';
      } else {
        catalogGrid.innerHTML = vehicles.map(AppAPI.vehicleCardTemplate).join("");
      }

      renderPagination(response.pagination);
    } catch (error) {
      catalogGrid.innerHTML = `<p class="loading">Erro ao carregar catálogo: ${AppAPI.escapeHtml(error.message)}</p>`;
      catalogStatus.textContent = "Falha ao consultar API.";
    }
  }

  filtersForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.page = 1;
    loadCatalog();
  });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      filtersForm.reset();
      state.page = 1;
      loadCatalog();
    });
  }

  syncFormWithURL();
  await loadCatalog();
})();
