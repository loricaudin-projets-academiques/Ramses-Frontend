import { Component, Input } from '@angular/core';
import { RgpdPopupModel } from '../models/rgpd-popup.model';
import { PopupRgpdService } from '../services/popup-rgpd/popup-rgpd.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-button-to-open-popup',
  standalone: true,
  imports: [NgClass],
  templateUrl: './button-to-open-popup.component.html',
  styleUrl: './button-to-open-popup.component.css'
})
export class ButtonToOpenPopupComponent {

  @Input()
  buttonPopup !: RgpdPopupModel;

  constructor(private popupRgpdService: PopupRgpdService) { }

  onClick(): void {
    this.popupRgpdService.openPopupByIdButton(this.buttonPopup.id);
  }
}
