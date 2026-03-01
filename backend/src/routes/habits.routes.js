const express = require("express");
const router = express.Router();
const Habit = require("../models/habit");

// GET - Obtener todos los hábitos
router.get("/", async (req, res) => {
  try {
    const habits = await Habit.find();
    res.json(habits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Crear hábito (ALTA)
router.post("/", async (req, res) => {
    try {
        const newHabit = new Habit(req.body);
        const savedHabit = await newHabit.save();
        res.status(201).json(savedHabit);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Actualizar hábito (CAMBIO)
router.put("/:id", async (req, res) => {
    try {
        const updatedHabit = await Habit.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedHabit) {
            return res.status(404).json({ message: "Hábito no encontrado" });
        }

        res.json(updatedHabit);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Eliminar hábito (BAJA)
router.delete("/:id", async (req, res) => {
    try {
        const deletedHabit = await Habit.findByIdAndDelete(req.params.id);

        if (!deletedHabit) {
            return res.status(404).json({ message: "Hábito no encontrado" });
        }

        res.json({ message: "Hábito eliminado correctamente" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;