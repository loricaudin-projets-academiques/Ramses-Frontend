import { Component } from '@angular/core';
import { RgpdActionModel } from '../models/rgpd-action.model';
import { RgpdActionService } from '../services/rgpd-action/rgpd-action.service';
import { PersonalDataComponent } from '../personal-data/personal-data.component';
import { RgpdPopupModel } from '../models/rgpd-popup.model';
import { PopupRgpdService } from '../services/popup-rgpd/popup-rgpd.service';
import { ButtonToOpenPopupComponent } from '../button-to-open-popup/button-to-open-popup.component';
import { BackgroundAnimationComponent } from '../../shared/background-animation/background-animation.component';
import { RgpdActionComponent } from '../rgpd-action/rgpd-action.component';
import { RouterOutlet } from '@angular/router';
import { UserSupportRgpdComponent } from '../message-management/user-support-rgpd/user-support-rgpd.component';

@Component({
  selector: 'app-rgpd-page',
  standalone: true,
  imports: [RouterOutlet, RgpdActionComponent, RgpdActionComponent, PersonalDataComponent, ButtonToOpenPopupComponent, BackgroundAnimationComponent, UserSupportRgpdComponent],
  templateUrl: './rgpd-page.component.html',
  styleUrl: './rgpd-page.component.css'
})
export class RgpdPageComponent {

  rgpdActions !: RgpdActionModel[];
  buttonRgpdPopup !: RgpdPopupModel[];

  constructor(private RgpdActionService: RgpdActionService,
    private popupRgpdService: PopupRgpdService,
  ) {
    this.rgpdActions = this.RgpdActionService.getAllRgpdAction();
    this.buttonRgpdPopup = this.popupRgpdService.getAllButtonToOpenPopup();
  }

}
