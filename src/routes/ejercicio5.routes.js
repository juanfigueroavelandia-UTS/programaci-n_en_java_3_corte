// src/routes/ejercicio5.routes.js
import { Router } from "express";
import { getSumaInventarios } from "../controllers/ejercicio5.controller.js";

const router = Router();

// Ruta: /api/productos/suma-inventarios
router.get("/productos/suma-inventarios", getSumaInventarios);

export default router;
