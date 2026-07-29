import { Request, Response, NextFunction } from "express";

export class AppError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
};

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error("Error:", err.message);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "JSON invalido en el cuerpo de la peticion" });
  }

  // Errores comunes de MySQL
  if (err.code === "ER_DUP_ENTRY") {
    return res.status(409).json({ error: "El registro ya existe (dato duplicado)" });
  }
  if (err.code === "ER_NO_REFERENCED_ROW_2" || err.code === "ER_ROW_IS_REFERENCED_2") {
    return res.status(409).json({ error: "Operacion invalida: relacion con otra tabla" });
  }
  if (err.code === "ECONNREFUSED") {
    return res.status(503).json({ error: "No se pudo conectar a la base de datos" });
  }

  res.status(500).json({ error: "Error interno del servidor" });
};
