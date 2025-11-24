// src/models/Registro.js
export default class Registro {
  #id;
  #nombre;
  #precio;
  #estado;
  #categoria;
  #proveedor;
  #inventario;

  constructor({ id, nombre, precio, estado, categoria, proveedor, inventario }) {
    this.#id = id;
    this.#nombre = nombre;
    this.#precio = precio;
    this.#estado = estado;
    this.#categoria = categoria;
    this.#proveedor = proveedor;
    this.#inventario = inventario;
  }

  get id() { return this.#id; }
  get nombre() { return this.#nombre; }
  get precio() { return this.#precio; }
  get estado() { return this.#estado; }
  get categoria() { return this.#categoria; }
  get proveedor() { return this.#proveedor; }
  get inventario() { return this.#inventario; }

  esActivo() {
    return this.#estado === "activo";
  }

  toJSON() {
    return {
      id: this.#id,
      nombre: this.#nombre,
      precio: this.#precio,
      estado: this.#estado,
      categoria: this.#categoria,
      proveedor: this.#proveedor,
      inventario: this.#inventario
    };
  }
}
