import { pool } from "../config/db";
import { Voluntario } from "../types";

const TABLE = "voluntarios";

export const VoluntarioRepository = {
  async getAll(): Promise<Voluntario[]> {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE}`);
    return rows as Voluntario[];
  },

  async getById(id: number): Promise<Voluntario | null> {
    const [rows]: any = await pool.query(`SELECT * FROM ${TABLE} WHERE id = ?`, [id]);
    return rows.length ? rows[0] : null;
  },

  async create(data: Voluntario): Promise<Voluntario> {
    const [result]: any = await pool.query(
      `INSERT INTO ${TABLE} (usuario_id, evento_id) VALUES (?, ?)`,
      [data.usuario_id, data.evento_id]
    );
    return { id: result.insertId, ...data };
  },

  async update(id: number, data: Voluntario): Promise<boolean> {
    const [result]: any = await pool.query(
      `UPDATE ${TABLE} SET usuario_id = ?, evento_id = ? WHERE id = ?`,
      [data.usuario_id, data.evento_id, id]
    );
    return result.affectedRows > 0;
  },

  async remove(id: number): Promise<boolean> {
    const [result]: any = await pool.query(`DELETE FROM ${TABLE} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  },
};
