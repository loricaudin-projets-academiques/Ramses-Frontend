import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { RgpdActionModel } from '../models/rgpd-action.model';
import { RgpdActionService } from '../services/rgpd-action/rgpd-action.service';
import { PersonalDataComponent } from '../personal-data/personal-data.component';
import { RgpdPopupModel } from '../models/rgpd-popup.model';
import { PopupRgpdService } from '../services/popup-rgpd/popup-rgpd.service';
import { ButtonToOpenPopupComponent } from '../button-to-open-popup/button-to-open-popup.component';
import { BackgroundAnimationComponent } from '../../shared/background-animation/background-animation.component';
import { RgpdActionComponent } from '../rgpd-action/rgpd-action.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-rgpd-page',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, RgpdActionComponent, RgpdActionComponent, PersonalDataComponent, ButtonToOpenPopupComponent, BackgroundAnimationComponent],
  templateUrl: './rgpd-page.component.html',
  styleUrl: './rgpd-page.component.css'
})
export class RgpdPageComponent {

  srcHome: String = 'icon/home.png';
  srcDisconnect: String = 'icon/disconnect.png';
  rgpdActions !: RgpdActionModel[];
  buttonRgpdPopup !: RgpdPopupModel[];

  constructor(private RgpdActionService: RgpdActionService,
    private popupRgpdService: PopupRgpdService,
  ) {
    this.rgpdActions = this.RgpdActionService.getAllRgpdAction();
    this.buttonRgpdPopup = this.popupRgpdService.getAllButtonToOpenPopup();
  }

}
