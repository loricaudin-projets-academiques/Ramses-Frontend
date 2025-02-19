import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { RgpdButtonComponent } from '../../rgpd-button/rgpd-button.component';
import { AbstractPopup } from '../abstract-popup';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-popup-rgpd-law',
  standalone: true,
  imports: [NgClass, RgpdButtonComponent],
  templateUrl: './popup-rgpd-law.component.html',
  styleUrls: ['./popup-rgpd-law.component.css', '../../styles/popup.css']
})
export class PopupRgpdLawComponent extends AbstractPopup {

  override nbPagination: number = 4;
  consented = false;

  updateConsent(): void {
    this.consented = !this.consented;
    this.consentService.updateConsent(this.userId, 1, this.consented).subscribe(() => {
      this.consentService.resetConsentList();
    });
  }

  override setTypeConsent(): void {
    this.consentService.getConsentGlobalRgpdRule(this.userId).subscribe((data) => {
      this.consented = data.value;
    })
  }
}
