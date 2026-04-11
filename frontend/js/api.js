(function attachApiHelpers() {
  let csrfToken = null;

  function escapeHtml(value) {
    if (typeof value !== "string") return "";
    return value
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

  function getImageUrl(url) {
    if (!url) return "/images/placeholder.svg";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return url;
  }

  async function fetchCsrfToken(force = false) {
    if (csrfToken && !force) return csrfToken;
    const response = await fetch("/api/csrf-token", {
      method: "GET",
      credentials: "include"
    });
    if (!response.ok) {
      throw new Error("Nao foi possivel obter token CSRF.");
    }
    const data = await response.json();
    if (!data.csrfToken) {
      throw new Error("Resposta de CSRF invalida.");
    }
    csrfToken = data.csrfToken;
    return csrfToken;
  }

  async function request(url, options = {}, retryOnCsrfError = true) {
    const method = (options.method || "GET").toUpperCase();
    const headers = new Headers(options.headers || {});
    const config = {
      ...options,
      method,
      headers,
      credentials: "include"
    };

    if (!headers.has("Accept")) {
      headers.set("Accept", "application/json");
    }

    if (options.body && typeof options.body === "object" && !(options.body instanceof FormData)) {
      headers.set("Content-Type", "application/json");
      config.body = JSON.stringify(options.body);
    }

    if (method !== "GET" && method !== "HEAD") {
      const token = await fetchCsrfToken(true);
      headers.set("x-csrf-token", token);
    }

    const response = await fetch(url, config);
    const isJson = (response.headers.get("content-type") || "").includes("application/json");
    const payload = isJson ? await response.json() : { message: await response.text() };

    if (!response.ok) {
      const message = payload.message || `Erro ${response.status}`;

      const isCsrfError =
        response.status === 403 && typeof message === "string" && message.toLowerCase().includes("csrf");

      if (isCsrfError && retryOnCsrfError && method !== "GET" && method !== "HEAD") {
        await fetchCsrfToken(true);
        return request(url, options, false);
      }

      const error = new Error(message);
      error.response = payload;
      throw error;
    }

    return payload;
  }

  function vehicleCardTemplate(vehicle) {
    const image = getImageUrl(vehicle.fotos && vehicle.fotos[0]);
    return `
      <article class="car-card">
        <img class="car-media" src="${escapeHtml(image)}" alt="${escapeHtml(vehicle.marca)} ${escapeHtml(vehicle.modelo)}" loading="lazy" />
        <div class="car-content">
          ${vehicle.destaque ? '<span class="badge">Destaque</span>' : ""}
          <h3>${escapeHtml(vehicle.marca)} ${escapeHtml(vehicle.modelo)}</h3>
          <p class="meta">${vehicle.ano} • ${vehicle.combustivel} • ${vehicle.cambio}</p>
          <p class="meta">${Number(vehicle.quilometragem || 0).toLocaleString("pt-BR")} km</p>
          <p class="price">${formatCurrency(vehicle.preco)}</p>
          <a class="btn btn-outline" href="/veiculo/${vehicle.id}">Ver detalhes</a>
        </div>
      </article>
    `;
  }

  window.AppAPI = {
    request,
    fetchCsrfToken,
    formatCurrency,
    escapeHtml,
    vehicleCardTemplate
  };
})();
