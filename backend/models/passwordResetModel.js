const { query } = require("../config/db");

async function createResetToken(adminId, tokenHash, expiresAt) {
  await query(
    "INSERT INTO password_resets (admin_id, token_hash, expira_em) VALUES (?, ?, ?)",
    [adminId, tokenHash, expiresAt]
  );
}

async function findValidToken(tokenHash) {
  const rows = await query(
    `SELECT id, admin_id, token_hash, expira_em, usado_em
     FROM password_resets
     WHERE token_hash = ? AND usado_em IS NULL AND expira_em > NOW()
     ORDER BY criado_em DESC
     LIMIT 1`,
    [tokenHash]
  );

  return rows[0] || null;
}

async function markTokenAsUsed(id) {
  await query("UPDATE password_resets SET usado_em = NOW() WHERE id = ?", [id]);
}

module.exports = {
  createResetToken,
  findValidToken,
  markTokenAsUsed
};
