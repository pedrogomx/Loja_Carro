const vehicleModel = require("../models/vehicleModel");

async function dashboard(req, res, next) {
  try {
    const data = await vehicleModel.getDashboardStats();

    return res.json({
      success: true,
      ...data
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  dashboard
};
