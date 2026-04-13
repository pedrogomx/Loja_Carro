let csrfToken = null;

function toObjectBody(value, headers) {
  if (!value || typeof value !== "object" || value instanceof FormData) {
    return value;
  }
  headers.set("Content-Type", "application/json");
  return JSON.stringify(value);
}

export function normalizeVehicleImages(fotos) {
  if (!fotos) return [];
  if (Array.isArray(fotos)) return fotos.filter(Boolean);
  if (typeof fotos === "string") {
    try {
      const parsed = JSON.parse(fotos);
      if (Array.isArray(parsed)) return parsed.filter(Boolean);
      if (typeof parsed === "string") return [parsed];
    } catch (error) {
      return fotos
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }
    return [fotos];
  }
  return [];
}

export function getImageUrl(url) {
  if (!url) return "/images/placeholder.svg";
  return url;
}

export function formatCurrency(value) {
  return Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

export async function fetchCsrfToken(force = false) {
  if (csrfToken && !force) return csrfToken;
  const response = await fetch("/api/csrf-token", {
    method: "GET",
    credentials: "include"
  });

  if (!response.ok) {
    throw new Error("Não foi possível obter token de segurança.");
  }

  const payload = await response.json();
  if (!payload.csrfToken) {
    throw new Error("Token CSRF inválido.");
  }

  csrfToken = payload.csrfToken;
  return csrfToken;
}

export async function apiRequest(url, options = {}, retryOnCsrfError = true) {
  const method = (options.method || "GET").toUpperCase();
  const headers = new Headers(options.headers || {});

  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  const config = {
    ...options,
    method,
    credentials: "include",
    headers
  };

  config.body = toObjectBody(options.body, headers);

  if (!["GET", "HEAD"].includes(method)) {
    headers.set("x-csrf-token", await fetchCsrfToken(true));
  }

  const response = await fetch(url, config);
  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json()
    : { message: await response.text() };

  if (!response.ok) {
    const message = payload.message || `Erro ${response.status}`;
    const isCsrfError = response.status === 403 && String(message).toLowerCase().includes("csrf");
    if (isCsrfError && retryOnCsrfError && !["GET", "HEAD"].includes(method)) {
      await fetchCsrfToken(true);
      return apiRequest(url, options, false);
    }

    throw new Error(message);
  }

  return payload;
}
