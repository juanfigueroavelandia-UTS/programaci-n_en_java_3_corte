// src/controllers/ejercicio4.controller.js
import { convertirAPesos } from "../services/ejercicio4.service.js";

export const getConversion = (req, res) => {
  try {
    const datos = convertirAPesos();
    res.status(200).json({
      mensaje: "Conversión USD -> COP",
      data: datos
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};
