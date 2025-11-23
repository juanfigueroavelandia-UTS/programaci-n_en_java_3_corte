// src/controllers/ejercicio5.controller.js
import { sumarInventarios } from "../services/ejercicio5.service.js";

export const getSumaInventarios = (req, res) => {
  try {
    const total = sumarInventarios();
    res.status(200).json({
      mensaje: "Suma total de inventarios",
      total
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};
