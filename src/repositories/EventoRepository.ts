import { pool } from "../config/db";
import { Evento } from "../types";

const TABLE = "eventos";

export const EventoRepository = {
  async getAll(): Promise<Evento[]> {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE}`);
    return rows as Evento[];
  },

  async getById(id: number): Promise<Evento | null> {
    const [rows]: any = await pool.query(`SELECT * FROM ${TABLE} WHERE id = ?`, [id]);
    return rows.length ? rows[0] : null;
  },

  async create(data: Evento): Promise<Evento> {
    const [result]: any = await pool.query(
      `INSERT INTO ${TABLE} (nombre, descripcion, fecha, municipio_id) VALUES (?, ?, ?, ?)`,
      [data.nombre, data.descripcion, data.fecha, data.municipio_id]
    );
    return { id: result.insertId, ...data };
  },

  async update(id: number, data: Evento): Promise<boolean> {
    const [result]: any = await pool.query(
      `UPDATE ${TABLE} SET nombre = ?, descripcion = ?, fecha = ?, municipio_id = ? WHERE id = ?`,
      [data.nombre, data.descripcion, data.fecha, data.municipio_id, id]
    );
    return result.affectedRows > 0;
  },

  async remove(id: number): Promise<boolean> {
    const [result]: any = await pool.query(`DELETE FROM ${TABLE} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  },
};
