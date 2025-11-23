// src/routes/ejercicio2.routes.js
import { Router } from "express";
import { getTotalActivos } from "../controllers/ejercicio2.controller.js";

const router = Router();

// Ruta: /api/productos/total-activos
router.get("/productos/total-activos", getTotalActivos);

export default router;
