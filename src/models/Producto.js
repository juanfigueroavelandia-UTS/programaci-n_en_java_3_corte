// src/models/Producto.js
export default class Producto {
  #id;
  #nombre;
  #precio;
  #estado;
  #proveedor;
  #inventario;

  constructor({ id, nombre, precio, estado, proveedor, inventario }) {
    this.#id = id;
    this.#nombre = nombre;
    this.#precio = precio;
    this.#estado = estado;
    this.#proveedor = proveedor;
    this.#inventario = inventario;
  }
  get id() { return this.#id; }
  get nombre() { return this.#nombre; }
  get precio() { return this.#precio; }
  get estado() { return this.#estado; }
  get proveedor() { return this.#proveedor; }
  get inventario() { return this.#inventario; }
  
  toJSON() {
    return {
      id: this.#id,
      nombre: this.#nombre,
      precio: this.#precio,
      estado: this.#estado,
      proveedor: this.#proveedor,
      inventario: this.#inventario,
    };
  }
  esActivo() {
    return this.#estado === "activo";
  }
}
