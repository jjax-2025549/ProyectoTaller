import { pool } from "../config/db";
import { Donacion } from "../types";

const TABLE = "donaciones";

export const DonacionRepository = {
  async getAll(): Promise<Donacion[]> {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE}`);
    return rows as Donacion[];
  },

  async getById(id: number): Promise<Donacion | null> {
    const [rows]: any = await pool.query(`SELECT * FROM ${TABLE} WHERE id = ?`, [id]);
    return rows.length ? rows[0] : null;
  },

  async create(data: Donacion): Promise<Donacion> {
    const [result]: any = await pool.query(
      `INSERT INTO ${TABLE} (monto, usuario_id, evento_id) VALUES (?, ?, ?)`,
      [data.monto, data.usuario_id, data.evento_id]
    );
    return { id: result.insertId, ...data };
  },

  async update(id: number, data: Donacion): Promise<boolean> {
    const [result]: any = await pool.query(
      `UPDATE ${TABLE} SET monto = ?, usuario_id = ?, evento_id = ? WHERE id = ?`,
      [data.monto, data.usuario_id, data.evento_id, id]
    );
    return result.affectedRows > 0;
  },

  async remove(id: number): Promise<boolean> {
    const [result]: any = await pool.query(`DELETE FROM ${TABLE} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  },
};
