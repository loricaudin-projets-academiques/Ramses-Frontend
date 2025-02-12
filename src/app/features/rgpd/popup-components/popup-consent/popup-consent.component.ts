import { Component, Inject, Input } from '@angular/core';
import { AbstractPopup } from '../abstract-popup';
import { NgClass } from '@angular/common';
import { RgpdButtonComponent } from '../../rgpd-button/rgpd-button.component';
import { Router } from '@angular/router';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { ElementRef } from '@angular/core';
import { ConsentService } from '../../services/consent/consent.service';
import { UserIdRgpdService } from '../../services/user-id-rgpd/user-id-rgpd.service';

@Component({
  selector: 'app-popup-consent',
  standalone: true,
  imports: [NgClass, RgpdButtonComponent],
  templateUrl: './popup-consent.component.html',
  styleUrls: ['./popup-consent.component.css', '../../styles/popup.css']
})
export class PopupConsentComponent extends AbstractPopup {

  override nbPagination: number = 9;

  constructor(
    private router: Router,
    override dialogRef: MatDialogRef<AbstractPopup>,
    @Inject(MAT_DIALOG_DATA) override data: any,
    override elementRef: ElementRef,
    override consentService: ConsentService,
    override userIdRgpdService: UserIdRgpdService
  ) {
    super(dialogRef, consentService, data, elementRef, userIdRgpdService);
    if (data.numPagination) {
      this.numPagination = data.numPagination
    } else {
      this.numPagination = 1;
    }
  }

  onClickManageConsent(): void {
    this.onClickBack();
    this.router.navigateByUrl('rgpd/manage-consent');
  }

}
