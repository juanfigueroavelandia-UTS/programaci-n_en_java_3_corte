// Ruta para obtener suma total de precios (Ejercicio 2)
import { Router } from "express";
import { sumaHandler } from "../controllers/suma.controller.js";
const router = Router();
router.get("/productos/total-activos", sumaHandler);
export default router;
