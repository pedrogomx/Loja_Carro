const contactModel = require("../models/contactModel");
const { sanitizeEmail, sanitizeText, toNumber } = require("../utils/sanitize");

async function create(req, res, next) {
  try {
    const payload = {
      nome: sanitizeText(req.body.nome, 120),
      email: sanitizeEmail(req.body.email),
      telefone: sanitizeText(req.body.telefone, 30),
      mensagem: sanitizeText(req.body.mensagem, 2500),
      veiculo_id: toNumber(req.body.veiculo_id, 0) || null
    };

    if (!payload.nome || (!payload.email && !payload.telefone)) {
      return res.status(400).json({
        success: false,
        message: "Informe pelo menos nome e um contato (email ou telefone)."
      });
    }

    if (!payload.email) {
      payload.email = `lead-${Date.now()}@atlantic.local`;
    }

    if (!payload.mensagem) {
      payload.mensagem = "Lead enviado pelo formulario rapido (sem mensagem adicional).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email) && !payload.email.endsWith("@atlantic.local")) {
      return res.status(400).json({
        success: false,
        message: "Informe um email valido."
      });
    }

    await contactModel.createContact(payload);
    return res.status(201).json({
      success: true,
      message: "Mensagem enviada com sucesso. Em breve entraremos em contato."
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  create
};
