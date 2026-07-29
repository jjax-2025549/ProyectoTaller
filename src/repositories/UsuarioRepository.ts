import { pool } from "../config/db";
import { Usuario } from "../types";

const TABLE = "usuarios";

export const UsuarioRepository = {
  async getAll(): Promise<Usuario[]> {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE}`);
    return rows as Usuario[];
  },

  async getById(id: number): Promise<Usuario | null> {
    const [rows]: any = await pool.query(`SELECT * FROM ${TABLE} WHERE id = ?`, [id]);
    return rows.length ? rows[0] : null;
  },

  async create(data: Usuario): Promise<Usuario> {
    const [result]: any = await pool.query(
      `INSERT INTO ${TABLE} (nombre, email, password, municipio_id, rol) VALUES (?, ?, ?, ?, ?)`,
      [data.nombre, data.email, data.password, data.municipio_id, data.rol]
    );
    return { id: result.insertId, ...data };
  },

  async update(id: number, data: Usuario): Promise<boolean> {
    const [result]: any = await pool.query(
      `UPDATE ${TABLE} SET nombre = ?, email = ?, password = ?, municipio_id = ?, rol = ? WHERE id = ?`,
      [data.nombre, data.email, data.password, data.municipio_id, data.rol, id]
    );
    return result.affectedRows > 0;
  },

  async remove(id: number): Promise<boolean> {
    const [result]: any = await pool.query(`DELETE FROM ${TABLE} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  },
};
