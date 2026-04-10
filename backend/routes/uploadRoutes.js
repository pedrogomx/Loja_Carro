const express = require("express");
const multer = require("multer");
const uploadController = require("../controllers/uploadController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 8
  },
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.startsWith("image/")) {
      return callback(new Error("Apenas arquivos de imagem são permitidos."));
    }
    return callback(null, true);
  }
});

router.post("/", requireAuth, upload.array("imagens", 8), uploadController.upload);

module.exports = router;
