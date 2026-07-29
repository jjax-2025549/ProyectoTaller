import { pool } from "../config/db";
import { Comentario } from "../types";

const TABLE = "comentarios";

export const ComentarioRepository = {
  async getAll(): Promise<Comentario[]> {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE}`);
    return rows as Comentario[];
  },

  async getById(id: number): Promise<Comentario | null> {
    const [rows]: any = await pool.query(`SELECT * FROM ${TABLE} WHERE id = ?`, [id]);
    return rows.length ? rows[0] : null;
  },

  async create(data: Comentario): Promise<Comentario> {
    const [result]: any = await pool.query(
      `INSERT INTO ${TABLE} (contenido, reporte_id, usuario_id) VALUES (?, ?, ?)`,
      [data.contenido, data.reporte_id, data.usuario_id]
    );
    return { id: result.insertId, ...data };
  },

  async update(id: number, data: Comentario): Promise<boolean> {
    const [result]: any = await pool.query(
      `UPDATE ${TABLE} SET contenido = ?, reporte_id = ?, usuario_id = ? WHERE id = ?`,
      [data.contenido, data.reporte_id, data.usuario_id, id]
    );
    return result.affectedRows > 0;
  },

  async remove(id: number): Promise<boolean> {
    const [result]: any = await pool.query(`DELETE FROM ${TABLE} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  },
};
