const { query } = require("../config/db");
const { toNumber } = require("../utils/sanitize");

const ORDER_MAP = {
  preco_menor: "preco ASC",
  preco_maior: "preco DESC",
  recentes: "ano DESC, data_cadastro DESC",
  menor_km: "quilometragem ASC",
  mais_vistos: "visualizacoes DESC"
};

function normalizeVehicle(row) {
  if (!row) return null;

  let fotos = [];
  const rawPhotos = row.fotos;

  if (Array.isArray(rawPhotos)) {
    fotos = rawPhotos;
  } else if (Buffer.isBuffer(rawPhotos)) {
    try {
      const parsed = JSON.parse(rawPhotos.toString("utf8"));
      fotos = Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      fotos = [];
    }
  } else if (typeof rawPhotos === "string" && rawPhotos.trim()) {
    try {
      const parsed = JSON.parse(rawPhotos);
      fotos = Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      fotos = [];
    }
  }

  return {
    ...row,
    destaque: Boolean(row.destaque),
    fotos: Array.isArray(fotos)
      ? fotos.map((item) => String(item || "").trim()).filter(Boolean)
      : []
  };
}

function buildFilters(filters = {}) {
  const where = ["1=1"];
  const params = [];

  if (filters.search) {
    where.push("(marca LIKE ? OR modelo LIKE ?)");
    params.push(`%${filters.search}%`, `%${filters.search}%`);
  }

  if (filters.marca) {
    where.push("marca = ?");
    params.push(filters.marca);
  }

  if (filters.modelo) {
    where.push("modelo LIKE ?");
    params.push(`%${filters.modelo}%`);
  }

  if (filters.cor) {
    where.push("LOWER(cor) LIKE ?");
    params.push(`%${String(filters.cor).toLowerCase()}%`);
  }

  if (filters.combustivel) {
    where.push("combustivel = ?");
    params.push(filters.combustivel);
  }

  if (filters.cambio) {
    where.push("cambio = ?");
    params.push(filters.cambio);
  }

  if (filters.status) {
    where.push("status = ?");
    params.push(filters.status);
  }

  if (filters.destaque !== undefined) {
    where.push("destaque = ?");
    params.push(filters.destaque ? 1 : 0);
  }

  const minPreco = toNumber(filters.precoMin, NaN);
  const maxPreco = toNumber(filters.precoMax, NaN);
  const ano = toNumber(filters.ano, NaN);
  const anoMin = toNumber(filters.anoMin, NaN);
  const anoMax = toNumber(filters.anoMax, NaN);
  const kmMax = toNumber(filters.kmMax, NaN);

  if (!Number.isNaN(minPreco)) {
    where.push("preco >= ?");
    params.push(minPreco);
  }

  if (!Number.isNaN(maxPreco)) {
    where.push("preco <= ?");
    params.push(maxPreco);
  }

  if (!Number.isNaN(ano)) {
    where.push("ano = ?");
    params.push(Math.trunc(ano));
  }

  if (!Number.isNaN(anoMin)) {
    where.push("ano >= ?");
    params.push(Math.trunc(anoMin));
  }

  if (!Number.isNaN(anoMax)) {
    where.push("ano <= ?");
    params.push(Math.trunc(anoMax));
  }

  if (!Number.isNaN(kmMax)) {
    where.push("quilometragem <= ?");
    params.push(Math.trunc(kmMax));
  }

  return { where, params };
}

async function listVehicles(filters = {}) {
  const page = Math.max(1, Math.trunc(toNumber(filters.page, 1)));
  const limit = Math.min(16, Math.max(1, Math.trunc(toNumber(filters.limit, 12))));
  const offset = (page - 1) * limit;
  const orderBy = ORDER_MAP[filters.ordenar] || ORDER_MAP.recentes;

  const { where, params } = buildFilters(filters);

  const countRows = await query(
    `SELECT COUNT(*) AS total FROM veiculos WHERE ${where.join(" AND ")}`,
    params
  );

  const rows = await query(
    `SELECT id, marca, modelo, ano, preco, quilometragem, cor, combustivel, cambio, fotos, descricao, destaque, status, data_cadastro, visualizacoes
     FROM veiculos
     WHERE ${where.join(" AND ")}
     ORDER BY ${orderBy}
     LIMIT ${limit} OFFSET ${offset}`,
    params
  );

  const availableRows = await query(
    "SELECT COUNT(*) AS total FROM veiculos WHERE status = 'disponivel'"
  );

  const total = countRows[0] ? countRows[0].total : 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    vehicles: rows.map(normalizeVehicle),
    pagination: {
      page,
      limit,
      total,
      totalPages
    },
    availableCount: availableRows[0] ? availableRows[0].total : 0
  };
}

async function getVehicleById(id) {
  const rows = await query(
    `SELECT id, marca, modelo, ano, preco, quilometragem, cor, combustivel, cambio, fotos, descricao, destaque, status, data_cadastro, visualizacoes
     FROM veiculos WHERE id = ? LIMIT 1`,
    [id]
  );
  return normalizeVehicle(rows[0]);
}

async function incrementViews(id) {
  await query("UPDATE veiculos SET visualizacoes = visualizacoes + 1 WHERE id = ?", [id]);
}

async function findSimilar(vehicle, limit = 4) {
  const safeLimit = Math.min(16, Math.max(1, Math.trunc(toNumber(limit, 4))));

  const rows = await query(
    `SELECT id, marca, modelo, ano, preco, quilometragem, cor, combustivel, cambio, fotos, descricao, destaque, status, data_cadastro, visualizacoes
     FROM veiculos
     WHERE id <> ? AND status = 'disponivel' AND (marca = ? OR combustivel = ?)
     ORDER BY destaque DESC, ano DESC
     LIMIT ${safeLimit}`,
    [vehicle.id, vehicle.marca, vehicle.combustivel]
  );

  return rows.map(normalizeVehicle);
}

async function createVehicle(payload) {
  await query(
    `INSERT INTO veiculos
      (marca, modelo, ano, preco, quilometragem, cor, combustivel, cambio, fotos, descricao, destaque, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      payload.marca,
      payload.modelo,
      payload.ano,
      payload.preco,
      payload.quilometragem,
      payload.cor,
      payload.combustivel,
      payload.cambio,
      JSON.stringify(payload.fotos || []),
      payload.descricao,
      payload.destaque ? 1 : 0,
      payload.status
    ]
  );

  const inserted = await query("SELECT LAST_INSERT_ID() AS id");
  return getVehicleById(inserted[0].id);
}

async function updateVehicle(id, payload) {
  const updates = [];
  const params = [];

  const map = {
    marca: "marca",
    modelo: "modelo",
    ano: "ano",
    preco: "preco",
    quilometragem: "quilometragem",
    cor: "cor",
    combustivel: "combustivel",
    cambio: "cambio",
    descricao: "descricao",
    status: "status"
  };

  Object.keys(map).forEach((key) => {
    if (payload[key] !== undefined) {
      updates.push(`${map[key]} = ?`);
      params.push(payload[key]);
    }
  });

  if (payload.fotos !== undefined) {
    updates.push("fotos = ?");
    params.push(JSON.stringify(payload.fotos || []));
  }

  if (payload.destaque !== undefined) {
    updates.push("destaque = ?");
    params.push(payload.destaque ? 1 : 0);
  }

  if (updates.length === 0) {
    return getVehicleById(id);
  }

  params.push(id);
  await query(`UPDATE veiculos SET ${updates.join(", ")} WHERE id = ?`, params);
  return getVehicleById(id);
}

async function deleteVehicle(id) {
  const result = await query("DELETE FROM veiculos WHERE id = ?", [id]);
  return result.affectedRows > 0;
}

async function getDashboardStats() {
  const summaryRows = await query(
    `SELECT
      COUNT(*) AS total,
      SUM(status = 'disponivel') AS disponiveis,
      SUM(status = 'reservado') AS reservados,
      SUM(status = 'vendido') AS vendidos,
      SUM(destaque = 1) AS destaque,
      AVG(preco) AS preco_medio
     FROM veiculos`
  );

  const fuelRows = await query(
    "SELECT combustivel, COUNT(*) AS total FROM veiculos GROUP BY combustivel"
  );

  const recentRows = await query(
    `SELECT id, marca, modelo, preco, status, data_cadastro
     FROM veiculos
     ORDER BY data_cadastro DESC
     LIMIT 5`
  );

  return {
    summary: summaryRows[0] || {},
    byFuel: fuelRows,
    recent: recentRows
  };
}

module.exports = {
  listVehicles,
  getVehicleById,
  findSimilar,
  incrementViews,
  createVehicle,
  updateVehicle,
  deleteVehicle,
  getDashboardStats
};
