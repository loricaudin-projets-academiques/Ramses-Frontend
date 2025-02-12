import { Component, ViewChild } from '@angular/core';
import { RgpdLogModel } from '../../models/rgpd-log.model';
import { RgpdLogComponent } from '../rgpd-log/rgpd-log.component';
import { RgpdLogService } from '../../services/rgpd-log/rgpd-log.service';
import { PersonelDataService } from '../../services/personel-data/personel-data.service';
import { PopupRgpdService } from '../../services/popup-rgpd/popup-rgpd.service';
import { UserIdRgpdService } from '../../services/user-id-rgpd/user-id-rgpd.service';
import { Subscription } from 'rxjs';
import { NotificationRgpdService } from '../../services/notification-rgpd/notification-rgpd.service';
import { AskVerifConsentComponent } from '../../ask-verif-consent/ask-verif-consent.component';

@Component({
  selector: 'app-cancel-operation-interface',
  standalone: true,
  imports: [RgpdLogComponent, AskVerifConsentComponent],
  templateUrl: './cancel-operation-interface.component.html',
  styleUrl: './cancel-operation-interface.component.css'
})
export class CancelOperationInterfaceComponent {

  rgpdLogList: RgpdLogModel[] = [];
  subsription !: Subscription;
  userId !: number;

  messageNotConsent: String = "Voulez-vous vraiment annuler cette opération ?";
  nameFirstButton: String = "Oui";
  nameSecondButton: String = "Non";

  constructor(private rgpdLogService: RgpdLogService,
    private personelDataService: PersonelDataService,
    private popupRgpdService: PopupRgpdService,
    private userIdRgpdService: UserIdRgpdService,
    private notificationRgpdService: NotificationRgpdService
  ) { }

  @ViewChild(AskVerifConsentComponent) verifConsent !: AskVerifConsentComponent;

  ngOnInit(): void {
    this.userIdRgpdService.getUserId();
    this.subsription = this.userIdRgpdService.getUserId().subscribe((data) => {
      this.userId = data;
      if (data >= 0) {
        this.rgpdLogService.fetchRgpdLogToCancelOperationn(data).subscribe(data => {
          this.rgpdLogList = data;
        });
      }
    });
  }

  idLogTmp !: number;
  onLogClick(id: number): void {
    this.verifConsent.displayPopUp();
    this.idLogTmp = id;
  }

  onClickFirstButton() {
    this.personelDataService.fetchCancelOperationByLogRgpd(this.idLogTmp).subscribe((data) => {
      this.popupRgpdService.openPopupMessage(data.message);
      this.rgpdLogService.resetRgpdLogList();
      this.rgpdLogService.fetchRgpdLogToCancelOperationn(this.userId).subscribe(data2 => {
        this.rgpdLogList = data2;
      });
      this.personelDataService.resetPersonalData();
      this.personelDataService.fetchUserById(this.userId).subscribe(data => { })
    });
    this.verifConsent.notDisplayPopUp();
  }

  onClickSecondButton() {
    this.verifConsent.notDisplayPopUp();
  }

}
