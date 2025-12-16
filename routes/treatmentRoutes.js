import express from "express";
import Treatment from "../models/Treatment.js";

const router = express.Router();

// POST nuevo tratamiento para un paciente
router.post("/:patientId", async (req, res) => {
  try {
    const { type, description } = req.body;

    const treatment = await Treatment.create({
      patientId: req.params.patientId,
      type,
      description,
    });

    res.json(treatment);
  } catch (err) {
    console.error("Error creating treatment:", err);
    res.status(500).json({ message: "Error al crear tratamiento" });
  }
});

// GET tratamientos por paciente
router.get("/by-patient/:id", async (req, res) => {
  const treatments = await Treatment.find({ patientId: req.params.id });
  res.json(treatments);
});

// DELETE tratamento
router.delete("/:id", async (req, res) => {
  try {
    await Treatment.findByIdAndDelete(req.params.id);
    res.json({ message: "Tratamiento eliminado" });
  } catch (err) {
    res.status(500).json({ message: "Error al eliminar tratamiento" });
  }
});

export default router;
