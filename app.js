import express from "express";
import cors from "cors";

import estadoRoutes from "./src/routes/estado.routes.js";
import sumaRoutes from "./src/routes/suma.routes.js";
import entregasRoutes from "./src/routes/entregas.routes.js";
import dolarRoutes from "./src/routes/dolar.routes.js";
import inventarioRoutes from "./src/routes/inventario.routes.js";

const app = express();
const PORT = 9876;

app.use(cors());
app.use(express.json());

app.use("/api", estadoRoutes);
app.use("/api", sumaRoutes);
app.use("/api", entregasRoutes);
app.use("/api", dolarRoutes);
app.use("/api", inventarioRoutes);

app.use((req, res) => {
  res.status(404).json({ mensaje: "ruta no encontrada" });
});

app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
