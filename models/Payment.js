import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  treatmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Treatment",
    required: false, // אפשר להשאיר אופציונלי
  },
  amount: {
    type: Number,
    required: true,
  },
  method: {
    type: String, // "efectivo", "tarjeta", "bizum", "transferencia"
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  notes: {
    type: String,
  },
});

export default mongoose.model("Payment", paymentSchema);
