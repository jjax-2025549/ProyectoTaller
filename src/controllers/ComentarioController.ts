import { Request, Response } from "express";
import { ComentarioRepository } from "../repositories/ComentarioRepository";
import { asyncHandler } from "../middleware/asyncHandler";
import { AppError } from "../middleware/errorHandler";

function validarCampos(data: any) {
  const faltantes: string[] = [];
    if (data.contenido === undefined || data.contenido === null || data.contenido === "") faltantes.push("contenido");
    if (data.reporte_id === undefined || data.reporte_id === null || data.reporte_id === "") faltantes.push("reporte_id");
    if (data.usuario_id === undefined || data.usuario_id === null || data.usuario_id === "") faltantes.push("usuario_id");
  if (faltantes.length > 0) {
    throw new AppError(`Campos obligatorios faltantes: ${faltantes.join(", ")}`, 400);
  }
}

function parseId(param: string): number {
  const id = Number(param);
  if (isNaN(id) || id <= 0) {
    throw new AppError("El id debe ser un numero valido", 400);
  }
  return id;
}

export const ComentarioController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const data = await ComentarioRepository.getAll();
    res.json(data);
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    const item = await ComentarioRepository.getById(id);
    if (!item) throw new AppError("Registro no encontrado", 404);
    res.json(item);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    if (!req.body || Object.keys(req.body).length === 0) {
      throw new AppError("El cuerpo de la peticion no puede estar vacio", 400);
    }
    validarCampos(req.body);
    const nuevo = await ComentarioRepository.create(req.body);
    res.status(201).json(nuevo);
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    if (!req.body || Object.keys(req.body).length === 0) {
      throw new AppError("El cuerpo de la peticion no puede estar vacio", 400);
    }
    validarCampos(req.body);
    const existente = await ComentarioRepository.getById(id);
    if (!existente) throw new AppError("Registro no encontrado", 404);
    await ComentarioRepository.update(id, req.body);
    res.json({ message: "Actualizado correctamente" });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    const existente = await ComentarioRepository.getById(id);
    if (!existente) throw new AppError("Registro no encontrado", 404);
    await ComentarioRepository.remove(id);
    res.json({ message: "Eliminado correctamente" });
  }),
};
