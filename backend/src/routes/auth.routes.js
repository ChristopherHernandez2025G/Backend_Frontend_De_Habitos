const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

// REGISTRO
router.post("/register", async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validar datos
        if (!username || !password) {
            return res.status(400).json({ message: "Faltan datos" });
        }

        // Verificar si ya existe
        const userExists = await User.findOne({ username });
        if (userExists) {
            return res.status(400).json({ message: "El usuario ya existe" });
        }

        // Encriptar contraseña
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Crear usuario
        const newUser = new User({
            username,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({ message: "Usuario registrado correctamente" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validar
        if (!username || !password) {
            return res.status(400).json({ message: "Faltan datos" });
        }

        // Buscar usuario
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: "Usuario no encontrado" });
        }

        // Comparar contraseña
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Contraseña incorrecta" });
        }

        // Crear token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET || "secreto123",
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login exitoso",
            token
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;