function sanitizeText(value, maxLength = 255) {
  if (typeof value !== "string") return "";

  return value
    .trim()
    .replace(/[<>&"']/g, (char) => {
      const replacements = {
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        "\"": "&quot;",
        "'": "&#39;"
      };
      return replacements[char] || char;
    })
    .slice(0, maxLength);
}

function sanitizeEmail(value) {
  return sanitizeText(value, 120).toLowerCase();
}

function sanitizeArray(value) {
  if (!Array.isArray(value)) return [];
  return value.map((item) => sanitizeText(String(item), 500)).filter(Boolean);
}

function toNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

module.exports = {
  sanitizeText,
  sanitizeEmail,
  sanitizeArray,
  toNumber
};
