// src/controllers/ejercicio1.controller.js

import { obtenerProductosActivos } from "../services/ejercicio1.service.js";

export const getProductosActivos = (req, res) => {
  try {
    const activos = obtenerProductosActivos();
    res.status(200).json({
      mensaje: "Productos activos encontrados",
      data: activos
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};
