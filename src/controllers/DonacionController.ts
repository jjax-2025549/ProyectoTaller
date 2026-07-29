import { Request, Response } from "express";
import { DonacionRepository } from "../repositories/DonacionRepository";
import { asyncHandler } from "../middleware/asyncHandler";
import { AppError } from "../middleware/errorHandler";

function validarCampos(data: any) {
  const faltantes: string[] = [];
    if (data.monto === undefined || data.monto === null || data.monto === "") faltantes.push("monto");
    if (data.usuario_id === undefined || data.usuario_id === null || data.usuario_id === "") faltantes.push("usuario_id");
    if (data.evento_id === undefined || data.evento_id === null || data.evento_id === "") faltantes.push("evento_id");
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

export const DonacionController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const data = await DonacionRepository.getAll();
    res.json(data);
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    const item = await DonacionRepository.getById(id);
    if (!item) throw new AppError("Registro no encontrado", 404);
    res.json(item);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    if (!req.body || Object.keys(req.body).length === 0) {
      throw new AppError("El cuerpo de la peticion no puede estar vacio", 400);
    }
    validarCampos(req.body);
    const nuevo = await DonacionRepository.create(req.body);
    res.status(201).json(nuevo);
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    if (!req.body || Object.keys(req.body).length === 0) {
      throw new AppError("El cuerpo de la peticion no puede estar vacio", 400);
    }
    validarCampos(req.body);
    const existente = await DonacionRepository.getById(id);
    if (!existente) throw new AppError("Registro no encontrado", 404);
    await DonacionRepository.update(id, req.body);
    res.json({ message: "Actualizado correctamente" });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    const existente = await DonacionRepository.getById(id);
    if (!existente) throw new AppError("Registro no encontrado", 404);
    await DonacionRepository.remove(id);
    res.json({ message: "Eliminado correctamente" });
  }),
};
