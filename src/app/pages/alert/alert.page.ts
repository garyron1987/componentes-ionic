
import { Component, inject } from '@angular/core';
import {
  AlertController,
  IonButton,
  IonContent
} from '@ionic/angular';

import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.page.html',
  styleUrls: ['./alert.page.scss'],
  standalone: true,
  imports: [IonButton, IonContent, HeaderComponent],
})
export class AlertPage {

  private readonly alertCtrl = inject(AlertController);

  async presentAlert(): Promise<void> {
    const alert = await this.alertCtrl.create({
      backdropDismiss: false,
      header: 'Alert',
      subHeader: 'Important message',
      message: 'This is an alert!',
      buttons: ['OK']
    });

    await alert.present();
  }

async presentAlertMultilpeButton(): Promise<void> {
  const alert = await this.alertCtrl.create({
    backdropDismiss: false,
    header: 'Alert',
    subHeader: 'Important message',
    message: 'This is an alert!',
    buttons: ['Cancel', 'Opne Modal', 'Delete']
  });

  await alert.present();
}


async presentAlertMultilpeButtonAction(): Promise<void> {
  const alert = await this.alertCtrl.create({
    backdropDismiss: false,
    header: 'Alert',
    subHeader: 'Important message',
    message: 'This is an alert!',
    buttons: [
      {
        text: 'OK!',
        handler: () => {
          console.log('Click en OK!');
        }
      },
      {
        text: 'Cancelar',
        role: 'cancel',
        cssClass: 'rojo'
      }
    ]
  });

  await alert.present();
}


}
