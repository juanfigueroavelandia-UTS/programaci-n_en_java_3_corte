import { listarActivos } from "../services/estado.service.js";

export const activosHandler = (req, res) => {
  const data = listarActivos();
  res.status(200).json({ mensaje: "activos", data });
};
