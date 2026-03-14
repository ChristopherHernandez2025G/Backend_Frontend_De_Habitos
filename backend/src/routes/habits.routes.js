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

// MARCAR HÁBITO COMO DONE

router.put("/:id/complete", async (req, res) => {

    try {

        const habit = await Habit.findById(req.params.id);

        if (!habit) {
            return res.status(404).json({ message: "Hábito no encontrado" });
        }

        const today = new Date();
        const lastCompleted = habit.lastCompleted;

        if (lastCompleted) {

            const diffTime = today - lastCompleted;
            const diffDays = diffTime / (1000 * 60 * 60 * 24);

            if (diffDays < 1) {
                return res.json(habit);
            }

            if (diffDays < 2) {
                habit.streak += 1;
            } else {
                habit.streak = 1;
            }

        } else {
            habit.streak = 1;
        }

        habit.lastCompleted = today;
        habit.completedToday = true;

        await habit.save();

        res.json(habit);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});

module.exports = router;