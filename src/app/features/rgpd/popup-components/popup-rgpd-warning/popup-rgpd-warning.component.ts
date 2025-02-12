import { Component } from '@angular/core';
import { AbstractPopup } from '../abstract-popup';
import { RgpdButtonComponent } from '../../rgpd-button/rgpd-button.component';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-popup-rgpd-warning',
  standalone: true,
  imports: [RgpdButtonComponent, NgClass],
  templateUrl: './popup-rgpd-warning.component.html',
  styleUrls: ['./popup-rgpd-warning.component.css', '../../styles/popup.css']
})
export class PopupRgpdWarningComponent extends AbstractPopup {

  override nbPagination: number = 1;
  override tabPagination: number[] = [];

  consented = false;

  updateConsent(): void {
    this.consented = !this.consented;
    this.consentService.updateConsent(this.userId, 2, this.consented).subscribe(() => {
      this.consentService.resetConsentList();
    });
  }

  override setTypeConsent(): void {
    this.consentService.getConsentGlobalRgpdRule(this.userId).subscribe((data) => {
      this.consented = data.value;
    })
  }
}
