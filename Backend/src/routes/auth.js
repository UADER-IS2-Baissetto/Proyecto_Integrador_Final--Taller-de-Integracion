const express = require("express");
const router = express.Router();

const {
    register,
    login,
    obtenerPerfil,
    loginGoogle
} = require("../controllers/authController");

const verificarToken = require("../middleware/auth");

// Registro
router.post("/register", register);

// Login
router.post("/login", login);

// Login con Google
router.post("/google", loginGoogle);

// Perfil del usuario autenticado
router.get("/perfil", verificarToken, obtenerPerfil);

module.exports = router;