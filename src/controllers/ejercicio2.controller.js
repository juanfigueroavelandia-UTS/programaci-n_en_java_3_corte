// src/controllers/ejercicio2.controller.js
import { calcularTotalActivos } from "../services/ejercicio2.service.js";

export const getTotalActivos = (req, res) => {
  try {
    const resultado = calcularTotalActivos();
    res.status(200).json({
      mensaje: "Precio total de productos activos",
      data: resultado
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};
