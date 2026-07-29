import { pool } from "../config/db";
import { Municipio } from "../types";

const TABLE = "municipios";

export const MunicipioRepository = {
  async getAll(): Promise<Municipio[]> {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE}`);
    return rows as Municipio[];
  },

  async getById(id: number): Promise<Municipio | null> {
    const [rows]: any = await pool.query(`SELECT * FROM ${TABLE} WHERE id = ?`, [id]);
    return rows.length ? rows[0] : null;
  },

  async create(data: Municipio): Promise<Municipio> {
    const [result]: any = await pool.query(
      `INSERT INTO ${TABLE} (nombre, departamento_id) VALUES (?, ?)`,
      [data.nombre, data.departamento_id]
    );
    return { id: result.insertId, ...data };
  },

  async update(id: number, data: Municipio): Promise<boolean> {
    const [result]: any = await pool.query(
      `UPDATE ${TABLE} SET nombre = ?, departamento_id = ? WHERE id = ?`,
      [data.nombre, data.departamento_id, id]
    );
    return result.affectedRows > 0;
  },

  async remove(id: number): Promise<boolean> {
    const [result]: any = await pool.query(`DELETE FROM ${TABLE} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  },
};
