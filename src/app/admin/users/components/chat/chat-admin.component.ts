import { Component, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MessageRgpdModel } from '../../../../features/rgpd/models/message-rgpd.model';
import { MessageRgpdService } from '../../../../features/rgpd/services/message-rgpd/message-rgpd.service';
import { NgClass } from '@angular/common';
import { MessageListComponent } from '../../../../features/rgpd/message-management/message-list/message-list.component';
import { UserIdRgpdService } from '../../../../features/rgpd/services/user-id-rgpd/user-id-rgpd.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { User } from '../../../../features/users/models/user';
import { UserAdminService } from '../../services/user-admin.service';
import { DatePipe } from '@angular/common';
import { TitleCasePipe, UpperCasePipe } from '@angular/common';
import { TemplateTableComponent } from '../../../../shared/components/template-table/template-table.component';
import { NotificationListComponent } from '../../../../features/rgpd/notification-list/notification-list.component';
import { NbNotificationComponent } from '../../../../features/rgpd/nb-notification/nb-notification.component';
import { NotificationRgpdService } from '../../../../features/rgpd/services/notification-rgpd/notification-rgpd.service';
import { Role } from 'app/features/users/models/role';
import { RoleService } from 'app/features/users/services/roles.service';

@Component({
  selector: 'app-chat-admin',
  standalone: true,
  imports: [NbNotificationComponent, TemplateTableComponent, ReactiveFormsModule, NgClass, MessageListComponent, DatePipe, TitleCasePipe, UpperCasePipe, NotificationListComponent],
  templateUrl: './chat-admin.component.html',
  styleUrl: './chat-admin.component.css'
})
export class ChatAdminComponent {
  formGroup!: FormGroup;
  messageValue = '';
  messages: MessageRgpdModel[] = [];
  srcImgSend = "icon/send.png";
  loader = true;
  subscription !: Subscription;
  adminId !: string;
  userId !: string;
  animationZoom = false;
  user: User | null = null;
  currentRole: Role | null = null;
  headers: string[] = [
    'CasId',
    'Nom',
    'E-mail',
    'Role',
    'Crée le',
    'Mis à jour le',
  ];

  displayMessageOrNotificationPage = true;
  nbMessage = 0;
  nbNotif = 0;
  time = 500;

  @ViewChild(MessageListComponent) childMessageList!: MessageListComponent;

  constructor(private fb: FormBuilder,
    private messageRgpdService: MessageRgpdService,
    private userIdRgpdService: UserIdRgpdService,
    private route: ActivatedRoute,
    private userAdminService: UserAdminService,
    private notificationRgpdService: NotificationRgpdService,
    private roleService: RoleService,
  ) { }

  ngOnInit(): void {
    this.loadInput();
    this.userIdRgpdService.setUserId();
    const tmpId = this.route.snapshot.paramMap.get('id');
    if (this.user) {
      this.roleService.getAllRolesByUserId(this.user.id).subscribe(roles => {
        for (const role of roles ){
          if (role.name === 'Admin' || role.name === 'Elève' || role.name === 'Staff' || role.name === 'Professeur') {
            this.currentRole = role;
          }
        }
      });
    }
    if (tmpId) {
      this.userId = tmpId;
      this.setUser();
    }

    this.subscription = this.userIdRgpdService.getUserId().subscribe((data) => {
      this.adminId = data;
      this.messageRgpdService.resetMessageList();
      this.messageRgpdService.fetchAllMessagesForNormalUser(this.userId).subscribe((dataMessage) => {
        this.loader = false;
        this.messages = dataMessage;
      });
    });

    this.messageRgpdService.fetchNbNotifMessageNotViewByAdmin(this.userId).subscribe((nb: number) => {
      this.nbMessage = nb;
    });

    this.messageRgpdService.fetchNotifViewResetAdmin(this.userId).subscribe(() => {
      setTimeout(() => {
        this.nbMessage = 0;
      }, this.time)
    });

    this.notificationRgpdService.fetchNbNotificationsNotViewByAdmin(this.userId).subscribe((nb: number) => {
      this.nbNotif = nb;
    });
  }

  setUser(): void {
    this.userAdminService.getUserById(this.userId).subscribe(
      user => {
        this.user = user;
      },
      error => {
        this.user = null;
        console.error('Erreur lors du chargement des notes:', error);
      }
    )
  }

  resetNbNotif(): void {
    this.nbNotif = 0;
  }

  ngOnDestroy(): void {
    this.messageRgpdService.resetMessageList();
    this.notificationRgpdService.resetNotification();
  }

  public loadInput(): void {
    this.messageValue = '';
    this.formGroup = this.fb.group({
      messageInput: ['']
    });
    this.formGroup.get('messageInput')?.valueChanges.subscribe(value => {
      this.messageValue = value;
    });
  }

  onButtonSendClick(): void {
    if (this.messageValue != '' && this.displayMessageOrNotificationPage) {
      this.animationZoom = !this.animationZoom;
      this.messageRgpdService.fetchSendMessageByAdmin(this.adminId, this.userId, this.messageValue).subscribe((data) => {
        if (data.state) {
          this.loadInput();
          data.value.senderId = 0;
          this.messageRgpdService.addMessage(data.value);
          this.childMessageList.scrollToBottom();
        }
      });
    }
  }

  changePageToMessage(): void {
    this.displayMessageOrNotificationPage = true;
  }

  changePageToNotification(): void {
    this.displayMessageOrNotificationPage = false;
  }

}
