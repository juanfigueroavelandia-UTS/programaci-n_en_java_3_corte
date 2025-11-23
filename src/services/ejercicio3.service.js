// src/services/ejercicio3.service.js
import productos from "../data/productos.data.js";
export const obtenerEntregasRecientes = () => {
  const recientes = [];

  productos.forEach(producto => {
    const entregas = producto.proveedor?.entregas || [];
    entregas.forEach(e => {
      const anio = Number(e.fecha.substring(0, 4));
      if (!Number.isNaN(anio) && anio >= 2020) {
        recientes.push({
          productoId: producto.id,
          productoNombre: producto.nombre,
          fecha: e.fecha,
          cantidad: e.cantidad
        });
      }
    });
  });

  return recientes;
};
