import express from "express";
import Patient from "../models/Patient.js";

const router = express.Router();

// GET all patients
router.get("/", async (req, res) => {
  const patients = await Patient.find();
  res.json(patients);
});

// GET single patient
router.get("/:id", async (req, res) => {
  const patient = await Patient.findById(req.params.id);
  res.json(patient);
});

// POST create patient
router.post("/", async (req, res) => {
  const newPatient = await Patient.create(req.body);
  res.json(newPatient);
});

// PUT update patient
router.put("/:id", async (req, res) => {
  const updated = await Patient.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

// DELETE patient
router.delete("/:id", async (req, res) => {
  await Patient.findByIdAndDelete(req.params.id);
  res.json({ message: "Paciente eliminado" });
});

export default router;
