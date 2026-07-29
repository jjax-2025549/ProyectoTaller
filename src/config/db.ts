import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

export async function verificarConexion() {
  try {
    const conn = await pool.getConnection();
    console.log("Conexion a MySQL establecida correctamente");
    conn.release();
  } catch (err: any) {
    console.error("No se pudo conectar a MySQL:", err.message);
    process.exit(1);
  }
}
