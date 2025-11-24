import productos from "../data/productos.data.js";
import Registro from "../models/Registro.js";

export const totalInventario = () => {
  const registros = productos.map(p => new Registro(p));
  return registros.reduce((acc, r) => acc + (r.inventario?.total || 0), 0);
};
