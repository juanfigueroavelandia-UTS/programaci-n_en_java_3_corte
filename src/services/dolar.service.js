import productos from "../data/productos.data.js";
import Registro from "../models/Registro.js";

export const convertirPreciosACOP = (tasa = 4250) => {
  const registros = productos.map(p => new Registro(p));
  return registros.map(r => {
    const usd = Number(r.precio) || 0;
    return {
      id: r.id,
      nombre: r.nombre,
      precioUSD: usd,
      precioCOP: usd * tasa
    };
  });
};

