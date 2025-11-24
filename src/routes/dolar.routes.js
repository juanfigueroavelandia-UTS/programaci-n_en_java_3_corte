// Ruta para convertir precios USD -> COP (Ejercicio 4)
import { Router } from "express";
import { dolarHandler } from "../controllers/dolar.controller.js";
const router = Router();
router.get("/productos/convertir", dolarHandler);
export default router;

