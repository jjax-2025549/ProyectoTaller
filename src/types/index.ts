export interface Departamento {
  id?: number;
  nombre: string;
  codigo: string;
}

export interface Municipio {
  id?: number;
  nombre: string;
  departamento_id: number;
}

export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  password: string;
  municipio_id: number;
  rol: string;
}

export interface CategoriaReporte {
  id?: number;
  nombre: string;
  descripcion: string;
}

export interface Reporte {
  id?: number;
  titulo: string;
  descripcion: string;
  estado: string;
  usuario_id: number;
  categoria_id: number;
  municipio_id: number;
}

export interface Comentario {
  id?: number;
  contenido: string;
  reporte_id: number;
  usuario_id: number;
}

export interface Evento {
  id?: number;
  nombre: string;
  descripcion: string;
  fecha: string;
  municipio_id: number;
}

export interface Voluntario {
  id?: number;
  usuario_id: number;
  evento_id: number;
}

export interface Donacion {
  id?: number;
  monto: number;
  usuario_id: number;
  evento_id: number;
}

export interface Recurso {
  id?: number;
  nombre: string;
  tipo: string;
  cantidad: number;
  municipio_id: number;
}

