// Ruta para sumar inventarios (Ejercicio 5)
import { Router } from "express";
import { inventarioHandler } from "../controllers/inventario.controller.js";
const router = Router();
router.get("/productos/suma-inventarios", inventarioHandler);
export default router;
