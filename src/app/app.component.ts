
import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonApp,
  IonRouterOutlet,
  IonMenu,
  IonMenuToggle,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonIcon
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  listOutline,
  alertCircleOutline,
  createOutline
} from 'ionicons/icons';
import type { Observable } from 'rxjs';

import { DataService } from './services/data';
import type { Componente } from '../interfaces/interfaces';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    AsyncPipe,
    RouterLink,
    IonApp,
    IonRouterOutlet,
    IonMenu,
    IonMenuToggle,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonIcon
  ],
})
export class AppComponent {

  private readonly dataService = inject(DataService);

  componentes: Observable<Componente[]> =
    this.dataService.getMenuOpts();

  constructor() {
    addIcons({
      listOutline,
      alertCircleOutline,
      createOutline
    });
  }
}
