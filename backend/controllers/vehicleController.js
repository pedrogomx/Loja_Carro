const vehicleModel = require("../models/vehicleModel");
const { validateVehiclePayload } = require("../utils/vehicleValidation");

async function list(req, res, next) {
  try {
    const filters = { ...req.query };

    if (!req.session.user && !filters.status) {
      filters.status = "disponivel";
    }

    const result = await vehicleModel.listVehicles(filters);
    return res.json({
      success: true,
      ...result
    });
  } catch (error) {
    return next(error);
  }
}

async function highlights(req, res, next) {
  try {
    const result = await vehicleModel.listVehicles({
      status: "disponivel",
      destaque: true,
      limit: req.query.limit || 6,
      page: 1
    });

    return res.json({
      success: true,
      vehicles: result.vehicles
    });
  } catch (error) {
    return next(error);
  }
}

async function detail(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "ID inválido."
      });
    }

    const vehicle = await vehicleModel.getVehicleById(id);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Veículo não encontrado."
      });
    }

    await vehicleModel.incrementViews(id);
    const similar = await vehicleModel.findSimilar(vehicle);

    return res.json({
      success: true,
      vehicle: {
        ...vehicle,
        visualizacoes: vehicle.visualizacoes + 1
      },
      similar
    });
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  try {
    const { errors, data } = validateVehiclePayload(req.body, { partial: false });
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Validação falhou.",
        errors
      });
    }

    const created = await vehicleModel.createVehicle(data);
    return res.status(201).json({
      success: true,
      message: "Veículo cadastrado com sucesso.",
      vehicle: created
    });
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "ID inválido."
      });
    }

    const current = await vehicleModel.getVehicleById(id);
    if (!current) {
      return res.status(404).json({
        success: false,
        message: "Veículo não encontrado."
      });
    }

    const { errors, data } = validateVehiclePayload(req.body, { partial: true });
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Validação falhou.",
        errors
      });
    }

    const updated = await vehicleModel.updateVehicle(id, data);
    return res.json({
      success: true,
      message: "Veículo atualizado com sucesso.",
      vehicle: updated
    });
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const id = Number(req.params.id);
    const deleted = await vehicleModel.deleteVehicle(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Veículo não encontrado."
      });
    }

    return res.json({
      success: true,
      message: "Veículo removido com sucesso."
    });
  } catch (error) {
    return next(error);
  }
}

async function quickUpdate(req, res, next) {
  try {
    const id = Number(req.params.id);
    const payload = {};

    if (req.body.status !== undefined) payload.status = req.body.status;
    if (req.body.destaque !== undefined) payload.destaque = req.body.destaque;

    const { errors, data } = validateVehiclePayload(payload, { partial: true });
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Dados inválidos.",
        errors
      });
    }

    const updated = await vehicleModel.updateVehicle(id, data);
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Veículo não encontrado."
      });
    }

    return res.json({
      success: true,
      message: "Veículo atualizado.",
      vehicle: updated
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  list,
  highlights,
  detail,
  create,
  update,
  remove,
  quickUpdate
};
