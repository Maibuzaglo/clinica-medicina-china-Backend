import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import PatientUser from "../models/PatientUser.js";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { name, email, pass } = req.body;

    if (!name || !email || !pass) {
      return res.status(400).json({ msg: "Todos los campos son obligatorios" });
    }

    const exists = await PatientUser.findOne({ email });
    if (exists) return res.status(400).json({ msg: "Email ya existe" });

    const hashed = await bcrypt.hash(pass, 10);

    const user = await PatientUser.create({
      name,
      email,
      password: hashed,
    });

    res.json({ msg: "Usuario creado", user });
  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.status(500).json({ msg: "Error en registro" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, pass } = req.body;

    const user = await PatientUser.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Usuario no existe" });

    const valid = await bcrypt.compare(pass, user.password);
    if (!valid) return res.status(400).json({ msg: "Contraseña incorrecta" });

    const token = jwt.sign(
      { id: user._id, role: "patient" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ msg: "Login success", token });
  } catch (err) {
    res.status(500).json({ msg: "Error en login" });
  }
});

// GET ALL USERS
router.get("/", async (req, res) => {
  try {
    const users = await PatientUser.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: "Error cargando usuarios" });
  }
});

// DELETE USER
router.delete("/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    const deleted = await PatientUser.findByIdAndDelete(userId);

    if (!deleted) {
      return res.status(404).json({ msg: "Usuario no encontrado" });
    }

    res.json({ msg: "Usuario eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ msg: "Error eliminando usuario" });
  }
});

export default router;
