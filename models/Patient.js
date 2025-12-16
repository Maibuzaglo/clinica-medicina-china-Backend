import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  phone: String,
  notes: String,
});

export default mongoose.model("Patient", patientSchema);
