import { Request, Response } from "express";
import { MunicipioRepository } from "../repositories/MunicipioRepository";
import { asyncHandler } from "../middleware/asyncHandler";
import { AppError } from "../middleware/errorHandler";

function validarCampos(data: any) {
  const faltantes: string[] = [];
    if (data.nombre === undefined || data.nombre === null || data.nombre === "") faltantes.push("nombre");
    if (data.departamento_id === undefined || data.departamento_id === null || data.departamento_id === "") faltantes.push("departamento_id");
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

export const MunicipioController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const data = await MunicipioRepository.getAll();
    res.json(data);
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    const item = await MunicipioRepository.getById(id);
    if (!item) throw new AppError("Registro no encontrado", 404);
    res.json(item);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    if (!req.body || Object.keys(req.body).length === 0) {
      throw new AppError("El cuerpo de la peticion no puede estar vacio", 400);
    }
    validarCampos(req.body);
    const nuevo = await MunicipioRepository.create(req.body);
    res.status(201).json(nuevo);
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    if (!req.body || Object.keys(req.body).length === 0) {
      throw new AppError("El cuerpo de la peticion no puede estar vacio", 400);
    }
    validarCampos(req.body);
    const existente = await MunicipioRepository.getById(id);
    if (!existente) throw new AppError("Registro no encontrado", 404);
    await MunicipioRepository.update(id, req.body);
    res.json({ message: "Actualizado correctamente" });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    const existente = await MunicipioRepository.getById(id);
    if (!existente) throw new AppError("Registro no encontrado", 404);
    await MunicipioRepository.remove(id);
    res.json({ message: "Eliminado correctamente" });
  }),
};
