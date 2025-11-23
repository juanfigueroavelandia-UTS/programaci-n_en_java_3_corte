// src/routes/ejercicio4.routes.js
import { Router } from "express";
import { getConversion } from "../controllers/ejercicio4.controller.js";

const router = Router();

// Ruta: /api/productos/convertir
router.get("/productos/convertir", getConversion);

export default router;
