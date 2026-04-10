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

    if (!payload.nome || !payload.email || !payload.mensagem) {
      return res.status(400).json({
        success: false,
        message: "Nome, email e mensagem são obrigatórios."
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email)) {
      return res.status(400).json({
        success: false,
        message: "Informe um email válido."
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
