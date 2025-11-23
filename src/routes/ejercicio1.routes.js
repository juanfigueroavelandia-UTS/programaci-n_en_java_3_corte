// src/routes/ejercicio1.routes.js
import { Router } from "express";
import { getProductosActivos } from "../controllers/ejercicio1.controller.js";

const router = Router();

// Ruta: /api/productos/activos
router.get("/productos/activos", getProductosActivos);

export default router;
