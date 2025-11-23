// app.js
// Archivo principal que inicia el servidor Express y registra las rutas.

import express from "express";
import cors from "cors";

// Importamos las rutas de cada ejercicio
import ejercicio1Routes from "./src/routes/ejercicio1.routes.js";
import ejercicio2Routes from "./src/routes/ejercicio2.routes.js";
import ejercicio3Routes from "./src/routes/ejercicio3.routes.js";
import ejercicio4Routes from "./src/routes/ejercicio4.routes.js";
import ejercicio5Routes from "./src/routes/ejercicio5.routes.js";

const app = express();
const PORT = 9876;

// Middlewares globales
app.use(cors());            // Permite peticiones desde cualquier origen (para pruebas)
app.use(express.json());    // Permite recibir JSON en body

// Registro de rutas bajo el prefijo /api
app.use("/api", ejercicio1Routes);
app.use("/api", ejercicio2Routes);
app.use("/api", ejercicio3Routes);
app.use("/api", ejercicio4Routes);
app.use("/api", ejercicio5Routes);

// Middleware para rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).json({ mensaje: "Ruta no encontrada" });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
