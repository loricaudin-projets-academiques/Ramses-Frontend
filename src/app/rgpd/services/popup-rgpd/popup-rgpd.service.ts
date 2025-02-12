import { Injectable } from '@angular/core';
import { RgpdPopupModel } from '../../models/rgpd-popup.model';
import { PopupRgpdLawComponent } from '../../popup-components/popup-rgpd-law/popup-rgpd-law.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { PopupRgpdWarningComponent } from '../../popup-components/popup-rgpd-warning/popup-rgpd-warning.component';
import { PopupMessageComponent } from '../../popup-components/popup-message/popup-message.component';
import { PopupConsentComponent } from '../../popup-components/popup-consent/popup-consent.component';

@Injectable({
  providedIn: 'root'
})
export class PopupRgpdService {

  private buttonPopup: RgpdPopupModel[] = [
    {
      id: 1,
      title: 'Connaitre vos droits',
      component: PopupRgpdLawComponent,
      classStyle: 'containerVosDroits'
    },
    {
      id: 2,
      title: 'Connaître les avertissements éventuelles',
      component: PopupRgpdWarningComponent,
      classStyle: 'containerAvertissement'
    },
    {
      id: 3,
      title: 'Connaître vos consentements',
      component: PopupConsentComponent,
      classStyle: 'containerConsentement'
    }
  ]

  private dialogRef: MatDialogRef<PopupRgpdLawComponent> | null = null;

  constructor(private dialog: MatDialog) { }

  getAllButtonToOpenPopup(): RgpdPopupModel[] {
    return this.buttonPopup;
  }

  private openPopup(component: any, message: string = '', additionalData: any = {}): void {
    if (this.dialogRef) {
      return;
    }

    this.dialogRef = this.dialog.open(component, {
      disableClose: true,
      data: { message, ...additionalData },
    });

    this.dialogRef.afterClosed().subscribe(() => {
      this.dialogRef = null;
    });
  }

  public openPopupByIdButton(id: number): void {
    const component = this.buttonPopup.find(button => button.id === id)?.component;
    if (component) {
      this.openPopup(component);
    }
  }

  public openPopLawRgpd(): void {
    this.openPopup(PopupRgpdLawComponent);
  }

  public openPopupWarningRgpd(): void {
    this.openPopup(PopupRgpdWarningComponent);
  }

  public openPopupMessage(message: string): void {
    this.openPopup(PopupMessageComponent, message)
  }

  public openPopupConsent(numPagination: number): void {
    this.openPopup(PopupConsentComponent, '', { numPagination });
  }

  public openPopupRgpdLaw(): void {
    this.openPopup(PopupRgpdLawComponent);
  }

}
