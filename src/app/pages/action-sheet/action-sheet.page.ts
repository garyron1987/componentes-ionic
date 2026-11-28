
import { Component, inject } from '@angular/core';
import {
  ActionSheetController,
  IonButton,
  IonContent
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  trashOutline,
  shareOutline,
  caretForwardCircleOutline,
  heartOutline,
  closeOutline
} from 'ionicons/icons';

import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-action-sheet',
  templateUrl: './action-sheet.page.html',
  styleUrls: ['./action-sheet.page.scss'],
  standalone: true,
  imports: [IonButton, IonContent, HeaderComponent],
})
export class ActionSheetPage {

  private readonly actionSheetCtrl = inject(ActionSheetController);

  constructor() {
    addIcons({
      trashOutline,
      shareOutline,
      caretForwardCircleOutline,
      heartOutline,
      closeOutline
    });
  }

  onClick(): void {
    void this.presentActionSheet();
  }

  async presentActionSheet(): Promise<void> {

    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Albumes',
      backdropDismiss: false,
      cssClass: 'my-custom-class',
      buttons: [
        {
          text: 'Delete',
          role: 'destructive',
          icon: 'trash-outline',
          cssClass: 'rojo',
          id: 'delete-button',
          data: {
            type: 'delete'
          },
          handler: () => {
            console.log('Delete clicked');
          }
        },
        {
          text: 'Share',
          icon: 'share-outline',
          data: 10,
          handler: () => {
            console.log('Share clicked');
          }
        },
        {
          text: 'Play (open modal)',
          icon: 'caret-forward-circle-outline',
          data: 'Data value',
          handler: () => {
            console.log('Play clicked');
          }
        },
        {
          text: 'Favorite',
          icon: 'heart-outline',
          handler: () => {
            console.log('Favorite clicked');
          }
        },
        {
          text: 'Cancel',
          icon: 'close-outline',
          role: 'cancel',
          handler: () => {
            console.log('Cancel clicked');
          }
        }
      ]
    });

    await actionSheet.present();

    const { role, data } = await actionSheet.onDidDismiss();

    console.log('Action Sheet cerrado:', role, data);
  }
}
