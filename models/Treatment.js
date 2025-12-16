import mongoose from "mongoose";

const treatmentSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  date: { type: Date, default: Date.now },
  type: { type: String, required: true },
  description: String,
});

export default mongoose.model("Treatment", treatmentSchema);
