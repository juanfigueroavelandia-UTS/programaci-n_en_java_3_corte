// src/routes/ejercicio3.routes.js
import { Router } from "express";
import { getEntregasRecientes } from "../controllers/ejercicio3.controller.js";

const router = Router();

// Ruta: /api/productos/entregas-recientes
router.get("/productos/entregas-recientes", getEntregasRecientes);

export default router;
