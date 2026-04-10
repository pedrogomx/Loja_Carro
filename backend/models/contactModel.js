const { query } = require("../config/db");

async function createContact(payload) {
  const result = await query(
    `INSERT INTO contatos
      (nome, email, telefone, mensagem, veiculo_id)
     VALUES (?, ?, ?, ?, ?)`,
    [
      payload.nome,
      payload.email,
      payload.telefone,
      payload.mensagem,
      payload.veiculo_id || null
    ]
  );

  return result.insertId;
}

module.exports = {
  createContact
};
