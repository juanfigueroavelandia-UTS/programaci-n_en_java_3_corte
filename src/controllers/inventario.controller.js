import { totalInventario } from "../services/inventario.service.js";

export const inventarioHandler = (req, res) => {
  const total = totalInventario();
  res.status(200).json({ mensaje: "total inventarios", total });
};
