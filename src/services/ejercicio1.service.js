import productos from "../data/productos.data.js";
export const obtenerProductosActivos = () => {
  const activos = productos.filter(p => p.estado === "activo");
  return activos;
};
