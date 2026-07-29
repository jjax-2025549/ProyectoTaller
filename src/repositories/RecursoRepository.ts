import { pool } from "../config/db";
import { Recurso } from "../types";

const TABLE = "recursos";

export const RecursoRepository = {
  async getAll(): Promise<Recurso[]> {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE}`);
    return rows as Recurso[];
  },

  async getById(id: number): Promise<Recurso | null> {
    const [rows]: any = await pool.query(`SELECT * FROM ${TABLE} WHERE id = ?`, [id]);
    return rows.length ? rows[0] : null;
  },

  async create(data: Recurso): Promise<Recurso> {
    const [result]: any = await pool.query(
      `INSERT INTO ${TABLE} (nombre, tipo, cantidad, municipio_id) VALUES (?, ?, ?, ?)`,
      [data.nombre, data.tipo, data.cantidad, data.municipio_id]
    );
    return { id: result.insertId, ...data };
  },

  async update(id: number, data: Recurso): Promise<boolean> {
    const [result]: any = await pool.query(
      `UPDATE ${TABLE} SET nombre = ?, tipo = ?, cantidad = ?, municipio_id = ? WHERE id = ?`,
      [data.nombre, data.tipo, data.cantidad, data.municipio_id, id]
    );
    return result.affectedRows > 0;
  },

  async remove(id: number): Promise<boolean> {
    const [result]: any = await pool.query(`DELETE FROM ${TABLE} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  },
};
