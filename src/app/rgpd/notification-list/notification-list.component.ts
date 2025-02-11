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
  displayMessage : boolean = false;
  displayButton : boolean = false; 
  message : String = ""; 

  state !: number; 
  idNotif !: number; 

  srcAccepted : String = "icon/accepted.png"; 
  srcRefused : String = "icon/refused.png";
  srcProgress : String = "icon/progress.png"

  constructor(private notificationRgpdService: NotificationRgpdService,
    private popupRgpdService: PopupRgpdService
  ) { }

  ngOnInit(): void {
    if (!this.type) {
      this.notificationRgpdService.fetchAllNotificationsForUser(this.userId).subscribe((notifications: NotificationRgpdModel[]) => {
        this.notificationList = notifications;
        console.log(this.notificationList); 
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
        console.log(this.notificationList); 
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

  public displayWarning(idNotif: number, state: number): void {
    this.displayButton = true;
    this.displayMessage = true;
    this.idNotif = idNotif; 
    this.state = state; 
    this.message = "Etes-vous sûr de vouloir effectuer cette opération ?"; 
  }

  public sendNotificationToUser(): void {
    this.notificationRgpdService.fetchSendNotificationByAdmin(this.userId, this.idNotif, this.state).subscribe((data) => {
      this.displayButton = false; 
      if (data) {
        this.message = "Votre réponse a été envoyé à l'utilisateur"; 
        this.notificationRgpdService.modifyNotification(data);
      } else {
        this.message = "Cette demande a déjà été traité"; 
      }
    });
  }

  nbOnDestroy(): void {
    this.notificationRgpdService.resetNotification();
  }

  onClickPopUp() {
    this.displayMessage = false;
    this.displayButton = false; 
  }

  onClickInPopUp(event : Event) {
    event.stopPropagation(); 
  }


}
