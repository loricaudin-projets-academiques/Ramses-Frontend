import { Component } from '@angular/core';
import { TypeOperationModel } from '../../models/type-operation.model';
import { NotificationRgpdService } from '../../services/notification-rgpd/notification-rgpd.service';
import { UserIdRgpdService } from '../../services/user-id-rgpd/user-id-rgpd.service';
import { Subscription } from 'rxjs';
import { PopupRgpdService } from '../../services/popup-rgpd/popup-rgpd.service';

@Component({
  selector: 'app-delete-data-interface',
  standalone: true,
  imports: [],
  templateUrl: './delete-data-interface.component.html',
  styleUrl: './delete-data-interface.component.css'
})
export class DeleteDataInterfaceComponent {

  popUpWarningIsDisplayed: boolean = false;
  messageDelete: TypeOperationModel[] = [];
  userId !: number;
  operation !: TypeOperationModel | undefined;
  subscription !: Subscription;

  constructor(private notificationRgpdService: NotificationRgpdService,
    private userIdRgpdService: UserIdRgpdService,
    private popupRgpdService: PopupRgpdService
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
    this.operation = this.messageDelete.find(operation => operation.id === type);
    this.popUpWarningIsDisplayed = true;
  }

  askForDelete() {
    if (this.operation) {
      this.notificationRgpdService.fetchSendNotificationByUser(this.userId, this.operation.id).subscribe((data) => {
        this.popUpWarningIsDisplayed = false;
        if (data) {
          this.popupRgpdService.openPopupMessage('Votre demande a été envoyé');
        } else {
          this.popupRgpdService.openPopupMessage('Vous avez déjà envoyé une demande pour ce type de suppression');
        }
      });
    }
  }

}
