import jwt from "jsonwebtoken";

export function auth(req, res, next) {
  const bearer = req.headers.authorization;

  if (!bearer) return res.status(401).json({ message: "No autorizado" });

  const token = bearer.split(" ")[1];

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ message: "Token inválido" });
  }
}
