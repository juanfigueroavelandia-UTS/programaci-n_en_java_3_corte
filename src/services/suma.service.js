import productos from "../data/productos.data.js";
import Registro from "../models/Registro.js";

export const calcularSumaPreciosActivos = () => {
  const registros = productos.map(p => new Registro(p));
  const activos = registros.filter(r => r.esActivo()).map(r => r.toJSON());
  const total = activos.reduce((acc, it) => acc + (Number(it.precio) || 0), 0);
  return { total, cantidad: activos.length, productos: activos };
};
