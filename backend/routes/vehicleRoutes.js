const express = require("express");
const vehicleController = require("../controllers/vehicleController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/", vehicleController.list);
router.get("/highlights", vehicleController.highlights);
router.get("/:id", vehicleController.detail);

router.post("/", requireAuth, vehicleController.create);
router.put("/:id", requireAuth, vehicleController.update);
router.patch("/:id", requireAuth, vehicleController.quickUpdate);
router.delete("/:id", requireAuth, vehicleController.remove);

module.exports = router;
