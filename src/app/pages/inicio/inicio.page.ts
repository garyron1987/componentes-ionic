
import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonIcon,
  IonButtons,
  IonMenuButton
} 
from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  listOutline,
  alertCircleOutline,
  createOutline,
  schoolOutline
} from 'ionicons/icons';
import type { Observable } from 'rxjs';

import type { Componente } from '../../../interfaces/interfaces';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [
    AsyncPipe,
    RouterLink,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonList,
    IonItem,
    IonIcon,
    IonButtons,
    IonMenuButton
  ],
})
export class InicioPage {

  private readonly dataService = inject(DataService);

  componentes: Observable<Componente[]> =
    this.dataService.getMenuOpts();

  constructor() {
    addIcons({
      listOutline,
      alertCircleOutline,
      createOutline,
      schoolOutline
      
    });
  }
}
