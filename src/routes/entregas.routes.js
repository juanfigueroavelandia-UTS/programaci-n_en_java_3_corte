// Ruta para obtener entregas desde 2020 (Ejercicio 3)
import { Router } from "express";
import { entregasHandler } from "../controllers/entregas.controller.js";
const router = Router();
router.get("/productos/entregas-recientes", entregasHandler);
export default router;
