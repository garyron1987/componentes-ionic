
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { NgForm } from '@angular/forms';
import {
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader
} from '@ionic/angular';

import { HeaderComponent } from '../../components/header/header.component';


@Component({
  selector: 'app-input',
  templateUrl: './input.page.html',
  styleUrls: ['./input.page.scss'],
  standalone: true,
  
imports: [
  FormsModule,
  HeaderComponent,
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader
],

})
export class InputPage {

  nombre: string = 'Fernando';

  usuario = {
    email: '',
    password: ''
  };

  onSubmit(formulario: NgForm): void {
    console.log('submit');
    console.log(this.usuario);
    console.log(formulario);
  }
}
