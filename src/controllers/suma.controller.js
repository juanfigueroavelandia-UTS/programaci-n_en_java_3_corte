import { calcularSumaPreciosActivos } from "../services/suma.service.js";

export const sumaHandler = (req, res) => {
  const data = calcularSumaPreciosActivos();
  res.status(200).json({ mensaje: "total precios activos", data });
};

