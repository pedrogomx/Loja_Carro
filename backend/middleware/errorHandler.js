function notFound(req, res) {
  return res.status(404).json({
    success: false,
    message: "Endpoint não encontrado."
  });
}

function errorHandler(error, req, res, next) {
  if (error.code === "EBADCSRFTOKEN") {
    return res.status(403).json({
      success: false,
      message: "Token CSRF inválido ou expirado."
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
