import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle,
  IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle,
  IonCardContent, IonProgressBar, IonButton, IonList, IonItem, IonLabel, IonBadge
} from '@ionic/angular/standalone';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterLink, IonHeader, IonToolbar, IonButtons, IonMenuButton,
    IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle,
    IonCardSubtitle, IonCardContent, IonProgressBar, IonButton,
    IonList, IonItem, IonLabel, IonBadge
  ],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button></ion-menu-button>
        </ion-buttons>
        <ion-title>FoKo - Tablero</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <!-- RF6: Avance Diario Consolidado -->
      <ion-card>
        <ion-card-header>
          <ion-card-subtitle>Avance Diario Consolidado (Tareas + Hábitos)</ion-card-subtitle>
          <ion-card-title>Progreso Total: {{ storage.porcentajeConsolidado() }}%</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-progress-bar [value]="storage.porcentajeConsolidado() / 100" color="success"></ion-progress-bar>
          <p class="ion-margin-top">
            <strong>Tareas:</strong> {{ storage.tareasCompletadasCount() }}/{{ storage.tareas().length }} ({{ storage.porcentajeTareas() }}%)
             | 
            <strong>Hábitos:</strong> {{ storage.habitosCompletadosCount() }}/{{ storage.habitos().length }} ({{ storage.porcentajeHabitos() }}%)
          </p>
        </ion-card-content>
      </ion-card>

      <!-- Resumen rápido de Tareas -->
      <ion-card>
        <ion-card-header>
          <ion-card-title>Tareas Recientes</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-list>
            @for (tarea of storage.tareas().slice(0, 4); track tarea.id) {
              <ion-item lines="none">
                <ion-label>{{ tarea.titulo }}</ion-label>
                <ion-badge slot="end" [color]="tarea.completada ? 'success' : 'medium'">
                  {{ tarea.completada ? 'Completada' : 'Pendiente' }}
                </ion-badge>
              </ion-item>
            } @empty {
              <p>No hay tareas registradas.</p>
            }
          </ion-list>
        </ion-card-content>
      </ion-card>

      <!-- Resumen rápido de Hábitos -->
      <ion-card>
        <ion-card-header>
          <ion-card-title>Hábitos Hoy</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-list>
            @for (habito of storage.habitos().slice(0, 4); track habito.id) {
              <ion-item lines="none">
                <ion-label>{{ habito.nombre }}</ion-label>
                <ion-badge slot="end" [color]="habito.completadoHoy ? 'success' : 'warning'">
                  {{ habito.completadoHoy ? 'Cumplido' : 'Pendiente' }}
                </ion-badge>
              </ion-item>
            } @empty {
              <p>No hay hábitos registrados.</p>
            }
          </ion-list>
        </ion-card-content>
      </ion-card>

      <ion-button expand="block" routerLink="/tareas">Ir a Gestión de Tareas</ion-button>
      <ion-button expand="block" fill="outline" class="ion-margin-top" routerLink="/habitos">Ir a Hábitos Diarios</ion-button>
    </ion-content>
  `
})
export class DashboardPage {
  storage = inject(StorageService);
}
