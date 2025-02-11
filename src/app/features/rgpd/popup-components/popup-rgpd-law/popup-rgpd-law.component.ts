import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { RgpdButtonComponent } from '../../rgpd-button/rgpd-button.component';
import { AbstractPopup } from '../abstract-popup';

@Component({
  selector: 'app-popup-rgpd-law',
  standalone: true,
  imports: [NgClass, RgpdButtonComponent],
  templateUrl: './popup-rgpd-law.component.html',
  styleUrls: ['./popup-rgpd-law.component.css', '../../styles/popup.css']
})
export class PopupRgpdLawComponent extends AbstractPopup {

  override nbPagination: number = 4;
}
