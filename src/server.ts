import dotenv from "dotenv";
import app from "./app";
import { verificarConexion } from "./config/db";

dotenv.config();

const PORT = process.env.PORT || 3000;

async function iniciar() {
  await verificarConexion();
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

iniciar();
