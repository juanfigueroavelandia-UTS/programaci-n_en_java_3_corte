import productos from "../data/productos.data.js";
export const convertirAPesos = () => {
  const DOLAR_EN_COP = 4250;

  return productos.map(p => ({
    id: p.id,
    nombre: p.nombre,
    precioUSD: Number(p.precio) || 0,
    precioCOP: (Number(p.precio) || 0) * DOLAR_EN_COP
  }));
};
