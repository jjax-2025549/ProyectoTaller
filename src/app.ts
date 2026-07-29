import express from "express";
import routes from "./routes";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ mensaje: "API Proyecto Taller - apoyando comunidades de Guatemala" });
});

app.use("/api", routes);

// Ruta no encontrada
app.use(notFoundHandler);

// Manejo centralizado de errores (siempre al final)
app.use(errorHandler);

export default app;
