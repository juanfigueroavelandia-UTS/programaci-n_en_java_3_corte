import productos from "../data/productos.data.js";
export const calcularTotalActivos = () => {
  const activos = productos.filter(p => p.estado === "activo");
  const total = activos.reduce((suma, producto) => {
    const precio = Number(producto.precio) || 0;
    const totalInventario = Number(producto.inventario?.total) || 0;
    return suma + (precio * totalInventario);
  }, 0);
  return {
    cantidad_activos: activos.length,
    total_general: total
  };
};
