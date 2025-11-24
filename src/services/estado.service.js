import productos from "../data/productos.data.js";
import Registro from "../models/Registro.js";

export const listarActivos = () => {
  const registros = productos.map(p => new Registro(p));
  return registros.filter(r => r.esActivo()).map(r => r.toJSON());
};
