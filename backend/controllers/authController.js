const bcrypt = require("bcrypt");
const crypto = require("crypto");
const userModel = require("../models/userModel");
const passwordResetModel = require("../models/passwordResetModel");
const { sanitizeEmail, sanitizeText } = require("../utils/sanitize");

async function login(req, res, next) {
  try {
    const email = sanitizeEmail(req.body.email);
    const password = sanitizeText(req.body.password, 120);

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Informe email e senha."
      });
    }

    const admin = await userModel.findByEmail(email);
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Credenciais inválidas."
      });
    }

    const passwordMatch = await bcrypt.compare(password, admin.senha_hash);
    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Credenciais inválidas."
      });
    }

    req.session.user = {
      id: admin.id,
      nome: admin.nome,
      email: admin.email
    };

    return res.json({
      success: true,
      message: "Login realizado com sucesso.",
      user: req.session.user
    });
  } catch (error) {
    return next(error);
  }
}

function logout(req, res, next) {
  req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie("connect.sid");
    return res.json({
      success: true,
      message: "Logout realizado."
    });
  });
}

function me(req, res) {
  if (!req.session.user) {
    return res.status(401).json({
      success: false,
      message: "Não autenticado."
    });
  }

  return res.json({
    success: true,
    user: req.session.user
  });
}

async function forgotPassword(req, res, next) {
  try {
    const email = sanitizeEmail(req.body.email);
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Informe um email válido."
      });
    }

    const admin = await userModel.findByEmail(email);
    if (!admin) {
      return res.json({
        success: true,
        message: "Se o email existir, enviaremos instruções de recuperação."
      });
    }

    const rawToken = crypto.randomBytes(24).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await passwordResetModel.createResetToken(admin.id, tokenHash, expiresAt);

    return res.json({
      success: true,
      message: "Token de recuperação gerado (ambiente local).",
      resetToken: rawToken
    });
  } catch (error) {
    return next(error);
  }
}

async function resetPassword(req, res, next) {
  try {
    const token = sanitizeText(req.body.token, 120);
    const newPassword = sanitizeText(req.body.newPassword, 120);

    if (!token || newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Token inválido ou senha curta (mínimo 6 caracteres)."
      });
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const resetEntry = await passwordResetModel.findValidToken(tokenHash);

    if (!resetEntry) {
      return res.status(400).json({
        success: false,
        message: "Token inválido ou expirado."
      });
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);
    await userModel.updatePassword(resetEntry.admin_id, passwordHash);
    await passwordResetModel.markTokenAsUsed(resetEntry.id);

    return res.json({
      success: true,
      message: "Senha redefinida com sucesso."
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  login,
  logout,
  me,
  forgotPassword,
  resetPassword
};
