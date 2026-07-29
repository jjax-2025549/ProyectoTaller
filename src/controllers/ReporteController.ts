import { Request, Response } from "express";
import { ReporteRepository } from "../repositories/ReporteRepository";
import { asyncHandler } from "../middleware/asyncHandler";
import { AppError } from "../middleware/errorHandler";

function validarCampos(data: any) {
  const faltantes: string[] = [];
    if (data.titulo === undefined || data.titulo === null || data.titulo === "") faltantes.push("titulo");
    if (data.usuario_id === undefined || data.usuario_id === null || data.usuario_id === "") faltantes.push("usuario_id");
    if (data.categoria_id === undefined || data.categoria_id === null || data.categoria_id === "") faltantes.push("categoria_id");
    if (data.municipio_id === undefined || data.municipio_id === null || data.municipio_id === "") faltantes.push("municipio_id");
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

export const ReporteController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const data = await ReporteRepository.getAll();
    res.json(data);
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    const item = await ReporteRepository.getById(id);
    if (!item) throw new AppError("Registro no encontrado", 404);
    res.json(item);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    if (!req.body || Object.keys(req.body).length === 0) {
      throw new AppError("El cuerpo de la peticion no puede estar vacio", 400);
    }
    validarCampos(req.body);
    const nuevo = await ReporteRepository.create(req.body);
    res.status(201).json(nuevo);
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    if (!req.body || Object.keys(req.body).length === 0) {
      throw new AppError("El cuerpo de la peticion no puede estar vacio", 400);
    }
    validarCampos(req.body);
    const existente = await ReporteRepository.getById(id);
    if (!existente) throw new AppError("Registro no encontrado", 404);
    await ReporteRepository.update(id, req.body);
    res.json({ message: "Actualizado correctamente" });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    const id = parseId(req.params.id);
    const existente = await ReporteRepository.getById(id);
    if (!existente) throw new AppError("Registro no encontrado", 404);
    await ReporteRepository.remove(id);
    res.json({ message: "Eliminado correctamente" });
  }),
};
