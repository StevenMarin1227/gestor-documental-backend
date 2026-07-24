import express from "express";

import {

  register,

  login,

  getUsers,

  getUserById,

  updateUser,

  updateUserStatus

} from "../controllers/authController.js";

import {

  verifyToken,

  requireRole

} from "../middleware/authMiddleware.js";

const router = express.Router();

/* =====================================================
   RUTAS PÚBLICAS
===================================================== */

/**
 * Iniciar sesión
 */
router.post(
  "/login",
  login
);

/* =====================================================
   RUTAS PROTEGIDAS
===================================================== */

/**
 * Registrar usuario
 * Solo administradores
 */
router.post(
  "/register",
  verifyToken,
  requireRole(["admin"]),
  register
);

/**
 * Obtener listado de usuarios
 */
router.get(
  "/users",
  verifyToken,
  requireRole(["admin"]),
  getUsers
);

/**
 * Obtener usuario por id
 */
router.get(
  "/users/:id",
  verifyToken,
  requireRole(["admin"]),
  getUserById
);

/**
 * Actualizar usuario
 */
router.put(
  "/users/:id",
  verifyToken,
  requireRole(["admin"]),
  updateUser
);

/**
 * Activar / Inactivar usuario
 */
router.patch(
  "/users/:id/status",
  verifyToken,
  requireRole(["admin"]),
  updateUserStatus
);

export default router;