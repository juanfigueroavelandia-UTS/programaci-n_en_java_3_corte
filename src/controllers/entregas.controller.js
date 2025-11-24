// src/controllers/ejercicio3.controller.js
import { entregasDesde2020 } from "../services/entregas.service.js";

export const entregasHandler = (req, res) => {
  const data = entregasDesde2020();
  res.status(200).json({ mensaje: "entregas >= 2020", data });
};
