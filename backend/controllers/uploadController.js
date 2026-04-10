const fs = require("fs/promises");
const path = require("path");
const sharp = require("sharp");

async function upload(req, res, next) {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Nenhuma imagem enviada."
      });
    }

    const uploadDir = path.join(__dirname, "..", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });

    const urls = [];

    for (const file of req.files) {
      const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}.webp`;
      const outputPath = path.join(uploadDir, fileName);

      // Redimensiona e converte para webp para manter qualidade com tamanho menor.
      await sharp(file.buffer)
        .resize({
          width: 1600,
          height: 900,
          fit: "inside",
          withoutEnlargement: true
        })
        .webp({ quality: 82 })
        .toFile(outputPath);

      urls.push(`/uploads/${fileName}`);
    }

    return res.status(201).json({
      success: true,
      message: "Imagens processadas com sucesso.",
      urls
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  upload
};
