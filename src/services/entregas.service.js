import productos from "../data/productos.data.js";
import Registro from "../models/Registro.js";

export const entregasDesde2020 = () => {
  const resultado = [];
  productos.forEach(p => {
    const reg = new Registro(p);
    const entregas = reg.proveedor?.entregas || [];
    entregas.forEach(e => {
      const anio = Number(e.fecha.substring(0,4));
      if (!Number.isNaN(anio) && anio >= 2020) {
        resultado.push({
          productoId: reg.id,
          productoNombre: reg.nombre,
          fecha: e.fecha,
          cantidad: e.cantidad
        });
      }
    });
  });
  return resultado;
};
