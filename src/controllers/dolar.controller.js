import { convertirPreciosACOP } from "../services/dolar.service.js";

export const dolarHandler = (req, res) => {
  const tasa = req.query.tasa ? Number(req.query.tasa) : undefined;
  const data = convertirPreciosACOP(tasa);
  res.status(200).json({ mensaje: "conversion USD->COP", data });
};
