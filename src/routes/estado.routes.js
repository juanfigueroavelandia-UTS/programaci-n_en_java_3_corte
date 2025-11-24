// Ruta para obtener productos activos (Ejercicio 1)
import { Router } from "express";
import { activosHandler } from "../controllers/estado.controller.js";
const router = Router();
router.get("/productos/activos", activosHandler);
export default router;
