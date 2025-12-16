import express from "express";
import Payment from "../models/Payment.js";

const router = express.Router();

// יצירת תשלום חדש
router.post("/", async (req, res) => {
  try {
    const payment = await Payment.create(req.body);
    res.json(payment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al crear el pago" });
  }
});

// כל התשלומים
router.get("/", async (req, res) => {
  try {
    const payments = await Payment.find().sort({ date: -1 });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: "Error al obtener pagos" });
  }
});

// יצירת תשלום למטופל ספציפי
router.post("/by-patient/:id", async (req, res) => {
  try {
    const payment = await Payment.create({
      amount: req.body.amount,
      method: req.body.method,
      patientId: req.params.id,
    });

    res.json(payment);
  } catch (err) {
    console.error("PAYMENT CREATE ERROR:", err);
    res.status(500).json({ message: "Error al crear pago del paciente" });
  }
});

// תשלומים לפי מטופל
router.get("/by-patient/:id", async (req, res) => {
  try {
    const payments = await Payment.find({ patientId: req.params.id }).sort({
      date: -1,
    });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: "Error al obtener pagos del paciente" });
  }
});

export default router;
