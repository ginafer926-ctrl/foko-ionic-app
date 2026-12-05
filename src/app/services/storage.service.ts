import { Injectable, signal, computed } from '@angular/core';
import { Tarea, Habito, PrioridadTarea } from '../models/foko.models';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly TAREAS_KEY = 'foko_tareas_v1';
  private readonly HABITOS_KEY = 'foko_habitos_v1';

  // Estado reactivo local-first (claves independientes)
  tareas = signal<Tarea[]>(this.cargarTareas());
  habitos = signal<Habito[]>(this.cargarHabitos());

  // Métricas individuales
  tareasCompletadasCount = computed(() =>
    this.tareas().filter(t => t.completada).length
  );

  habitosCompletadosCount = computed(() =>
    this.habitos().filter(h => h.completadoHoy).length
  );

  porcentajeTareas = computed(() => {
    const lista = this.tareas();
    if (lista.length === 0) return 0;
    return Math.round((this.tareasCompletadasCount() / lista.length) * 100);
  });

  porcentajeHabitos = computed(() => {
    const lista = this.habitos();
    if (lista.length === 0) return 0;
    return Math.round((this.habitosCompletadosCount() / lista.length) * 100);
  });

  // RF6: Porcentaje de avance diario consolidado (tareas + hábitos)
  porcentajeConsolidado = computed(() => {
    const totalRegistros = this.tareas().length + this.habitos().length;
    if (totalRegistros === 0) return 0;
    const totalCompletados =
      this.tareasCompletadasCount() + this.habitosCompletadosCount();
    return Math.round((totalCompletados / totalRegistros) * 100);
  });

  private cargarTareas(): Tarea[] {
    const data = localStorage.getItem(this.TAREAS_KEY);
    return data ? JSON.parse(data) : [];
  }

  private guardarTareas(lista: Tarea[]): void {
    localStorage.setItem(this.TAREAS_KEY, JSON.stringify(lista));
    this.tareas.set(lista);
  }

  private cargarHabitos(): Habito[] {
    const data = localStorage.getItem(this.HABITOS_KEY);
    return data ? JSON.parse(data) : [];
  }

  private guardarHabitos(lista: Habito[]): void {
    localStorage.setItem(this.HABITOS_KEY, JSON.stringify(lista));
    this.habitos.set(lista);
  }

  // RF1: Registrar nueva tarea localmente (título, descripción, fecha límite y prioridad)
  agregarTarea(
    titulo: string,
    descripcion: string,
    fechaLimite: string,
    prioridad: PrioridadTarea = 'Media'
  ): void {
    const nueva: Tarea = {
      id: Date.now().toString(),
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      fechaLimite,
      prioridad,
      completada: false,
      creadaEn: Date.now()
    };
    this.guardarTareas([nueva, ...this.tareas()]);
  }

  // RF2: Alternar estado completada/pendiente
  alternarEstadoTarea(id: string): void {
    const actualizada = this.tareas().map(t =>
      t.id === id ? { ...t, completada: !t.completada } : t
    );
    this.guardarTareas(actualizada);
  }

  // RF3: Eliminar tarea localmente
  eliminarTarea(id: string): void {
    const filtrada = this.tareas().filter(t => t.id !== id);
    this.guardarTareas(filtrada);
  }

  // RF5: Registrar nuevo hábito de bienestar en almacenamiento local independiente
  agregarHabito(nombre: string, categoria: string = 'Bienestar'): void {
    const nuevo: Habito = {
      id: Date.now().toString(),
      nombre: nombre.trim(),
      categoria: categoria.trim() || 'Bienestar',
      completadoHoy: false,
      racha: 0,
      creadoEn: Date.now()
    };
    this.guardarHabitos([nuevo, ...this.habitos()]);
  }

  // RF5: Marcar o desmarcar el cumplimiento diario del hábito y actualizar racha
  alternarCumplimientoHabito(id: string): void {
    const actualizada = this.habitos().map(h => {
      if (h.id !== id) return h;
      const nuevoEstado = !h.completadoHoy;
      const nuevaRacha = nuevoEstado ? h.racha + 1 : Math.max(0, h.racha - 1);
      return { ...h, completadoHoy: nuevoEstado, racha: nuevaRacha };
    });
    this.guardarHabitos(actualizada);
  }

  // Eliminar hábito localmente
  eliminarHabito(id: string): void {
    const filtrada = this.habitos().filter(h => h.id !== id);
    this.guardarHabitos(filtrada);
  }
}
