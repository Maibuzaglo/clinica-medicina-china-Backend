import mongoose from "mongoose";

const patientUserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, required: true, unique: true },
    password: String,
  },
  { timestamps: true } //  זה מוסיף createdAt ו-updatedAt אוטומטית
  // כל משתמש חדש יקבל createdAt אוטומטית.
  //דף Users שלך יוכל להציג תאריך הרשמה תקין.
);

export default mongoose.model("PatientUser", patientUserSchema);
