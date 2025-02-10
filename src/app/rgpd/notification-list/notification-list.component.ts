import { Component, EventEmitter, Input, Output, ElementRef, ViewChild } from '@angular/core';
import { NotificationRgpdModel } from '../models/notification-rgpd.model';
import { NotificationRgpdService } from '../services/notification-rgpd/notification-rgpd.service';
import { CustomDatePipe } from '../pipe/custom-date.pipe';
import { NgClass } from '@angular/common';
import { PopupRgpdService } from '../services/popup-rgpd/popup-rgpd.service';

@Component({
  selector: 'app-notification-list',
  standalone: true,
  imports: [CustomDatePipe, NgClass],
  templateUrl: './notification-list.component.html',
  styleUrl: './notification-list.component.css'
})
export class NotificationListComponent {

  @Input()
  userId !: number;

  @Input()
  type: boolean = false;

  @Output()
  resetNbNotif = new EventEmitter()

  notificationList: NotificationRgpdModel[] = [];
  isLoading: boolean = true;
  srcImageDate: String = 'icon/date.png';
  timer: number = 0;

  constructor(private notificationRgpdService: NotificationRgpdService,
    private popupRgpdService: PopupRgpdService
  ) { }

  ngOnInit(): void {
    if (!this.type) {
      this.notificationRgpdService.fetchAllNotificationsForUser(this.userId).subscribe((notifications: NotificationRgpdModel[]) => {
        this.notificationList = notifications;
        this.isLoading = false;
      });

      this.notificationRgpdService.fetchResetAllNotifNotViewByUser(this.userId).subscribe((data) => {
        setTimeout(() => {
          this.resetNbNotif.emit();
        }, this.timer)
      })
    } else {
      this.notificationRgpdService.fetchAllNotificationsForAdmin(this.userId).subscribe((notifications: NotificationRgpdModel[]) => {
        this.notificationList = notifications;
        this.isLoading = false;
      });

      this.notificationRgpdService.fetchResetAllNotifNotViewByAdmin(this.userId).subscribe((data) => {
        setTimeout(() => {
          this.resetNbNotif.emit();
        }, this.timer)
      });
    }
  }

  @ViewChild('scrollChat') private chatBox!: ElementRef;

  ngAfterViewInit() {
    this.scrollToBottom();
  }

  scrollToBottom() {
    setTimeout(() => {
      this.chatBox.nativeElement.scrollTop = this.chatBox.nativeElement.scrollHeight;
    }, 200);
  }

  public sendNotificationToUser(idNotif: number, state: number): void {
    this.notificationRgpdService.fetchSendNotificationByAdmin(this.userId, idNotif, state).subscribe((data) => {
      if (data) {
        this.popupRgpdService.openPopupMessage("Votre réponse a été envoyé à l'utilisateur");
      } else {
        this.popupRgpdService.openPopupMessage("Cette demande a déjà été traité");
      }
    });
  }

  nbOnDestroy(): void {
    this.notificationRgpdService.resetNotification();
  }

}
