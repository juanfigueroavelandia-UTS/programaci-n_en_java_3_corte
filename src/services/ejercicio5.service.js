// src/services/ejercicio5.service.js
import productos from "../data/productos.data.js";
export const sumarInventarios = () => {
  return productos.reduce((suma, p) => suma + (p.inventario?.total || 0), 0);
};
