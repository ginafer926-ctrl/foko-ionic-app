export type PrioridadTarea = 'Alta' | 'Media' | 'Baja';

export interface Tarea {
  id: string;
  titulo: string;
  descripcion: string;
  fechaLimite: string;
  prioridad: PrioridadTarea;
  completada: boolean;
  creadaEn: number;
}

export interface Habito {
  id: string;
  nombre: string;
  categoria: string;
  completadoHoy: boolean;
  racha: number;
  creadoEn: number;
}
