const path = require("path");
const fs = require("fs/promises");
const express = require("express");
const session = require("express-session");
const helmet = require("helmet");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const authRoutes = require("./routes/authRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const contactRoutes = require("./routes/contactRoutes");
const adminRoutes = require("./routes/adminRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const { csrfProtection } = require("./middleware/csrf");
const { errorHandler, notFound } = require("./middleware/errorHandler");
const { query } = require("./config/db");
const userModel = require("./models/userModel");

dotenv.config({ path: path.join(__dirname, "..", ".env") });

const app = express();
const port = Number(process.env.PORT || 3000);

const frontendDir = path.join(__dirname, "..", "frontend");
const adminDir = path.join(__dirname, "..", "admin");
const uploadsDir = path.join(__dirname, "uploads");

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "troque-essa-chave",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 1000 * 60 * 60 * 8
    }
  })
);

app.use("/uploads", express.static(uploadsDir, { maxAge: "30d" }));
app.use("/frontend", express.static(frontendDir));
app.use("/admin", express.static(adminDir));
app.use("/css", express.static(path.join(frontendDir, "css")));
app.use("/js", express.static(path.join(frontendDir, "js")));
app.use("/images", express.static(path.join(frontendDir, "images")));

app.get("/", (req, res) => {
  res.sendFile(path.join(frontendDir, "index.html"));
});

app.get("/catalogo", (req, res) => {
  res.sendFile(path.join(frontendDir, "catalogo.html"));
});

app.get("/sobre", (req, res) => {
  res.sendFile(path.join(frontendDir, "sobre.html"));
});

app.get("/contato", (req, res) => {
  res.sendFile(path.join(frontendDir, "contato.html"));
});

app.get("/veiculo/:id", (req, res) => {
  res.sendFile(path.join(frontendDir, "veiculo.html"));
});

app.get("/painel", (req, res) => {
  res.sendFile(path.join(adminDir, "painel.html"));
});

app.get("/api/csrf-token", csrfProtection, (req, res) => {
  return res.json({
    success: true,
    csrfToken: req.csrfToken()
  });
});

app.use("/api", (req, res, next) => {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    return next();
  }
  return csrfProtection(req, res, next);
});

app.use("/api/auth", authRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/uploads", uploadRoutes);

app.use(notFound);
app.use(errorHandler);

async function bootstrapDatabase() {
  await fs.mkdir(uploadsDir, { recursive: true });
  
  // Try to connect to database, but allow running in dev mode without it
  try {
    await query("SELECT 1");
    console.log("âœ“ Conectado ao banco de dados MySQL");
    
    await userModel.ensureDefaultAdmin({
      name: process.env.ADMIN_DEFAULT_NAME || "Administrador AutoShow",
      email: process.env.ADMIN_DEFAULT_EMAIL || "admin@autoshow.com",
      password: process.env.ADMIN_DEFAULT_PASSWORD || "admin123",
      bcrypt
    });
  } catch (error) {
    console.warn("âš  MySQL nÃ£o conectou. O site pÃºblico pode abrir, mas painel admin e CRUD exigem banco ativo.");
    console.warn("  Detalhes:", error.code);
  }
}

async function bootstrap() {
  await bootstrapDatabase();
  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
  });
}

if (process.env.VERCEL) {
  bootstrapDatabase().catch((error) => {
    console.error("Erro ao inicializar banco no ambiente serverless:", error);
  });
} else {
  bootstrap().catch((error) => {
    console.error("Erro ao iniciar servidor:", error);
    process.exit(1);
  });
}

module.exports = app;

