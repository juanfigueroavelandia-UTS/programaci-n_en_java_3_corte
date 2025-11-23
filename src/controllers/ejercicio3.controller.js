// src/controllers/ejercicio3.controller.js
import { obtenerEntregasRecientes } from "../services/ejercicio3.service.js";

export const getEntregasRecientes = (req, res) => {
  try {
    const data = obtenerEntregasRecientes();
    res.status(200).json({
      mensaje: "Entregas desde 2020 o posteriores",
      data
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};
