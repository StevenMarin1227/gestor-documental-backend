import express from "express";
import { register, login, getUsers } from "../controllers/authController.js";
import { verifyToken, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

// Registro protegido (ESTADO ACTUAL)
router.post("/register",
  verifyToken,
  requireRole(["admin"]),
  register);

router.post("/login", login);

router.get(
  "/users",
  verifyToken,
  requireRole(["admin"]),
  getUsers
);

export default router;