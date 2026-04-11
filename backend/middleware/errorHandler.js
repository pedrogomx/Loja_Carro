function notFound(req, res) {
  return res.status(404).json({
    success: false,
    message: "Endpoint não encontrado."
  });
}

function isDatabaseConnectionError(error) {
  const dbCodes = new Set([
    "ECONNREFUSED",
    "ENOTFOUND",
    "ETIMEDOUT",
    "PROTOCOL_CONNECTION_LOST",
    "ER_ACCESS_DENIED_ERROR",
    "ER_BAD_DB_ERROR",
    "ER_NO_SUCH_TABLE"
  ]);

  return Boolean(error && typeof error.code === "string" && dbCodes.has(error.code));
}

function errorHandler(error, req, res, next) {
  if (error.code === "EBADCSRFTOKEN") {
    return res.status(403).json({
      success: false,
      message: "Token CSRF inválido ou expirado."
    });
  }

  if (isDatabaseConnectionError(error)) {
    return res.status(503).json({
      success: false,
      message:
        "Banco de dados indisponível. Inicie/configure o MySQL e execute database/schema.sql (e opcionalmente database/seeds.sql)."
    });
  }

  console.error(error);
  return res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Erro interno do servidor."
  });
}

module.exports = {
  notFound,
  errorHandler
};
