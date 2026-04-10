const { query } = require("../config/db");

async function findByEmail(email) {
  const rows = await query(
    "SELECT id, nome, email, senha_hash FROM admins WHERE email = ? LIMIT 1",
    [email]
  );

  return rows[0] || null;
}

async function findById(id) {
  const rows = await query(
    "SELECT id, nome, email, criado_em FROM admins WHERE id = ? LIMIT 1",
    [id]
  );

  return rows[0] || null;
}

async function ensureDefaultAdmin({ name, email, password, bcrypt }) {
  const existing = await query("SELECT COUNT(*) AS total FROM admins");
  if ((existing[0] && existing[0].total) > 0) return;

  const passwordHash = await bcrypt.hash(password, 10);
  await query(
    "INSERT INTO admins (nome, email, senha_hash) VALUES (?, ?, ?)",
    [name, email, passwordHash]
  );
}

async function updatePassword(adminId, passwordHash) {
  await query("UPDATE admins SET senha_hash = ? WHERE id = ?", [passwordHash, adminId]);
}

module.exports = {
  findByEmail,
  findById,
  ensureDefaultAdmin,
  updatePassword
};
