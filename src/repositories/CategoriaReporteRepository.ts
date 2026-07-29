import { pool } from "../config/db";
import { CategoriaReporte } from "../types";

const TABLE = "categorias_reporte";

export const CategoriaReporteRepository = {
  async getAll(): Promise<CategoriaReporte[]> {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE}`);
    return rows as CategoriaReporte[];
  },

  async getById(id: number): Promise<CategoriaReporte | null> {
    const [rows]: any = await pool.query(`SELECT * FROM ${TABLE} WHERE id = ?`, [id]);
    return rows.length ? rows[0] : null;
  },

  async create(data: CategoriaReporte): Promise<CategoriaReporte> {
    const [result]: any = await pool.query(
      `INSERT INTO ${TABLE} (nombre, descripcion) VALUES (?, ?)`,
      [data.nombre, data.descripcion]
    );
    return { id: result.insertId, ...data };
  },

  async update(id: number, data: CategoriaReporte): Promise<boolean> {
    const [result]: any = await pool.query(
      `UPDATE ${TABLE} SET nombre = ?, descripcion = ? WHERE id = ?`,
      [data.nombre, data.descripcion, id]
    );
    return result.affectedRows > 0;
  },

  async remove(id: number): Promise<boolean> {
    const [result]: any = await pool.query(`DELETE FROM ${TABLE} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  },
};
