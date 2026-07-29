import { pool } from "../config/db";
import { Reporte } from "../types";

const TABLE = "reportes";

export const ReporteRepository = {
  async getAll(): Promise<Reporte[]> {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE}`);
    return rows as Reporte[];
  },

  async getById(id: number): Promise<Reporte | null> {
    const [rows]: any = await pool.query(`SELECT * FROM ${TABLE} WHERE id = ?`, [id]);
    return rows.length ? rows[0] : null;
  },

  async create(data: Reporte): Promise<Reporte> {
    const [result]: any = await pool.query(
      `INSERT INTO ${TABLE} (titulo, descripcion, estado, usuario_id, categoria_id, municipio_id) VALUES (?, ?, ?, ?, ?, ?)`,
      [data.titulo, data.descripcion, data.estado, data.usuario_id, data.categoria_id, data.municipio_id]
    );
    return { id: result.insertId, ...data };
  },

  async update(id: number, data: Reporte): Promise<boolean> {
    const [result]: any = await pool.query(
      `UPDATE ${TABLE} SET titulo = ?, descripcion = ?, estado = ?, usuario_id = ?, categoria_id = ?, municipio_id = ? WHERE id = ?`,
      [data.titulo, data.descripcion, data.estado, data.usuario_id, data.categoria_id, data.municipio_id, id]
    );
    return result.affectedRows > 0;
  },

  async remove(id: number): Promise<boolean> {
    const [result]: any = await pool.query(`DELETE FROM ${TABLE} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  },
};
