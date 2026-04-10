const { sanitizeArray, sanitizeText, toNumber } = require("./sanitize");

const ALLOWED_FUELS = ["Gasolina", "Flex", "Diesel", "Elétrico"];
const ALLOWED_GEARBOX = ["Manual", "Automático"];
const ALLOWED_STATUS = ["disponivel", "reservado", "vendido"];

function toBoolean(value, fallback = false) {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const parsed = value.toLowerCase();
    if (parsed === "true" || parsed === "1" || parsed === "on") return true;
    if (parsed === "false" || parsed === "0" || parsed === "off") return false;
  }
  if (typeof value === "number") return value === 1;
  return fallback;
}

function parsePhotos(value) {
  if (Array.isArray(value)) return sanitizeArray(value);

  if (typeof value !== "string" || !value.trim()) return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? sanitizeArray(parsed) : [];
  } catch (error) {
    return value
      .split(",")
      .map((url) => sanitizeText(url, 500))
      .filter(Boolean);
  }
}

function validateVehiclePayload(payload, options = {}) {
  const partial = Boolean(options.partial);
  const errors = [];

  const data = {
    marca: sanitizeText(payload.marca, 80),
    modelo: sanitizeText(payload.modelo, 80),
    ano: Math.trunc(toNumber(payload.ano, 0)),
    preco: toNumber(payload.preco, 0),
    quilometragem: Math.max(0, Math.trunc(toNumber(payload.quilometragem, 0))),
    cor: sanitizeText(payload.cor, 40),
    combustivel: sanitizeText(payload.combustivel, 20),
    cambio: sanitizeText(payload.cambio, 20),
    fotos: parsePhotos(payload.fotos),
    descricao: sanitizeText(payload.descricao, 4000),
    destaque: toBoolean(payload.destaque, false),
    status: sanitizeText(payload.status, 20) || "disponivel"
  };

  if (!partial || payload.marca !== undefined) {
    if (!data.marca) errors.push("Marca é obrigatória.");
  }

  if (!partial || payload.modelo !== undefined) {
    if (!data.modelo) errors.push("Modelo é obrigatório.");
  }

  if (!partial || payload.ano !== undefined) {
    if (!Number.isInteger(data.ano) || data.ano < 1950 || data.ano > 2100) {
      errors.push("Ano inválido.");
    }
  }

  if (!partial || payload.preco !== undefined) {
    if (!Number.isFinite(data.preco) || data.preco <= 0) {
      errors.push("Preço inválido.");
    }
  }

  if (!partial || payload.combustivel !== undefined) {
    if (!ALLOWED_FUELS.includes(data.combustivel)) {
      errors.push(`Combustível deve ser: ${ALLOWED_FUELS.join(", ")}.`);
    }
  }

  if (!partial || payload.cambio !== undefined) {
    if (!ALLOWED_GEARBOX.includes(data.cambio)) {
      errors.push(`Câmbio deve ser: ${ALLOWED_GEARBOX.join(", ")}.`);
    }
  }

  if (!partial || payload.status !== undefined) {
    if (!ALLOWED_STATUS.includes(data.status)) {
      errors.push(`Status deve ser: ${ALLOWED_STATUS.join(", ")}.`);
    }
  }

  if (partial) {
    const partialData = {};
    const keys = [
      "marca",
      "modelo",
      "ano",
      "preco",
      "quilometragem",
      "cor",
      "combustivel",
      "cambio",
      "fotos",
      "descricao",
      "destaque",
      "status"
    ];

    keys.forEach((key) => {
      if (payload[key] !== undefined) {
        partialData[key] = data[key];
      }
    });

    return { errors, data: partialData };
  }

  return { errors, data };
}

module.exports = {
  ALLOWED_FUELS,
  ALLOWED_GEARBOX,
  ALLOWED_STATUS,
  validateVehiclePayload
};
