import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { NgForm } from '@angular/forms';
import {
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonList, IonListHeader, IonLabel } from '@ionic/angular';

import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-input',
  templateUrl: './input.page.html',
  styleUrls: ['./input.page.scss'],
  standalone: true,
  imports: [IonLabel, IonListHeader, 
    FormsModule,
    HeaderComponent,
    IonButton,
    IonContent,
    IonInput,
    IonItem,
    IonList
  ]
})
export class InputPage {

  curso = {
    nombre: '',
    instructor: '',
    duracion: null as number | null,
    cupos: null as number | null
  };

  get datosValidos(): boolean {
    return (
      this.curso.nombre.trim().length >= 5 &&
      this.curso.instructor.trim().length > 0 &&
      this.curso.duracion !== null &&
      Number(this.curso.duracion) > 5 &&
      this.curso.cupos !== null &&
      Number.isInteger(Number(this.curso.cupos)) &&
      Number(this.curso.cupos) > 0
    );
  }

  onSubmit(formulario: NgForm): void {
    if (formulario.invalid || !this.datosValidos) {
      return;
    }

    console.log('Curso registrado correctamente');
    console.log('Nombre:', this.curso.nombre);
    console.log('Instructor:', this.curso.instructor);
    console.log('Duración:', this.curso.duracion);
    console.log('Cupos:', this.curso.cupos);
  }
}
