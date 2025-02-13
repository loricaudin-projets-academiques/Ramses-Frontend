import { Component, ViewChild } from '@angular/core';
import { TypeOperationModel } from '../../models/type-operation.model';
import { NotificationRgpdService } from '../../services/notification-rgpd/notification-rgpd.service';
import { UserIdRgpdService } from '../../services/user-id-rgpd/user-id-rgpd.service';
import { Subscription } from 'rxjs';
import { PopupRgpdService } from '../../services/popup-rgpd/popup-rgpd.service';
import { RgpdLogService } from '../../services/rgpd-log/rgpd-log.service';
import { ConsentService } from '../../services/consent/consent.service';
import { ConsentModel } from '../../models/consent.model';
import { AskVerifConsentComponent } from '../../ask-verif-consent/ask-verif-consent.component';

@Component({
  selector: 'app-delete-data-interface',
  standalone: true,
  imports: [AskVerifConsentComponent],
  templateUrl: './delete-data-interface.component.html',
  styleUrl: './delete-data-interface.component.css'
})
export class DeleteDataInterfaceComponent {

  popUpWarningIsDisplayed: boolean = false;
  messageDelete: TypeOperationModel[] = [];
  userId !: number;
  operation !: TypeOperationModel | undefined;
  subscription !: Subscription;
  messageNotConsent: String = "Vous n'avez pas accepté certains termes du reglement";
  nameFirstButton: String = "Checker le règlement général";
  nameSecondButton: String = "Checker les avertissements";

  @ViewChild(AskVerifConsentComponent) verifConsent !: AskVerifConsentComponent;

  constructor(private notificationRgpdService: NotificationRgpdService,
    private userIdRgpdService: UserIdRgpdService,
    private popupRgpdService: PopupRgpdService,
    private rgpdLogService: RgpdLogService,
    private consentService: ConsentService
  ) {
    this.messageDelete = this.notificationRgpdService.getAllTypeMessageDeleting()
  }

  ngOnInit() {
    this.userIdRgpdService.setUserId();
    this.subscription = this.userIdRgpdService.getUserId().subscribe((userId) => {
      this.userId = userId;
    });
  }

  notDisplayPopUpWarning() {
    this.popUpWarningIsDisplayed = false;
  }

  displayPopUpWarning(type: number): void {
    this.consentService.getConsentGlobalWarning(this.userId).subscribe((data: ConsentModel) => {
      const op: boolean = data.value;
      this.consentService.getConsentGlobalRgpdRule(this.userId).subscribe((data2: ConsentModel) => {
        const op2: boolean = data2.value;
        if (op && op2) {
          this.operation = this.messageDelete.find(operation => operation.id === type);
          this.popUpWarningIsDisplayed = true;
        } else {
          this.verifConsent.displayPopUp();
        }
      })
    })
  }

  askForDelete() {
    if (this.operation) {
      this.notificationRgpdService.fetchSendNotificationByUser(this.userId, this.operation.id).subscribe((data) => {
        this.popUpWarningIsDisplayed = false;
        if (data) {
          this.popupRgpdService.openPopupMessage('Votre demande a été envoyé');
          this.rgpdLogService.resetRgpdLogList();
        } else {
          this.popupRgpdService.openPopupMessage('Vous avez déjà envoyé une demande pour ce type de suppression');
        }
      });
    }
  }

  openFirstPopUp() {
    this.popupRgpdService.openPopupRgpdLaw();
    this.verifConsent.notDisplayPopUp();
  }

  openSecondPopUp() {
    this.popupRgpdService.openPopupWarningRgpd();
    this.verifConsent.notDisplayPopUp();
  }
}
