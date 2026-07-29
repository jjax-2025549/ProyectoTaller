import { pool } from "../config/db";
import { Departamento } from "../types";

const TABLE = "departamentos";

export const DepartamentoRepository = {
  async getAll(): Promise<Departamento[]> {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE}`);
    return rows as Departamento[];
  },

  async getById(id: number): Promise<Departamento | null> {
    const [rows]: any = await pool.query(`SELECT * FROM ${TABLE} WHERE id = ?`, [id]);
    return rows.length ? rows[0] : null;
  },

  async create(data: Departamento): Promise<Departamento> {
    const [result]: any = await pool.query(
      `INSERT INTO ${TABLE} (nombre, codigo) VALUES (?, ?)`,
      [data.nombre, data.codigo]
    );
    return { id: result.insertId, ...data };
  },

  async update(id: number, data: Departamento): Promise<boolean> {
    const [result]: any = await pool.query(
      `UPDATE ${TABLE} SET nombre = ?, codigo = ? WHERE id = ?`,
      [data.nombre, data.codigo, id]
    );
    return result.affectedRows > 0;
  },

  async remove(id: number): Promise<boolean> {
    const [result]: any = await pool.query(`DELETE FROM ${TABLE} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  },
};
