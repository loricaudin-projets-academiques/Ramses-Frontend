import { Component, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MessageRgpdModel } from '../../../../rgpd/models/message-rgpd.model';
import { MessageRgpdService } from '../../../../rgpd/services/message-rgpd/message-rgpd.service';
import { NgClass } from '@angular/common';
import { MessageListComponent } from '../../../../rgpd/message-management/message-list/message-list.component';
import { UserIdRgpdService } from '../../../../rgpd/services/user-id-rgpd/user-id-rgpd.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { User } from '../../../../features/users/models/user';
import { UserAdminService } from '../../services/user-admin.service';
import { DatePipe } from '@angular/common';
import { TitleCasePipe, UpperCasePipe } from '@angular/common';
import { TemplateTableComponent } from '../../../../shared/components/template-table/template-table.component';

@Component({
  selector: 'app-chat-admin',
  standalone: true,
  imports: [TemplateTableComponent, ReactiveFormsModule, NgClass, MessageListComponent, DatePipe, TitleCasePipe, UpperCasePipe],
  templateUrl: './chat-admin.component.html',
  styleUrl: './chat-admin.component.css'
})
export class ChatAdminComponent {

  formGroup!: FormGroup;
  messageValue: string = '';
  messages: MessageRgpdModel[] = [];
  srcImgSend: String = "icon/send.png";
  loader: boolean = true;
  subscription !: Subscription;
  adminId !: number;
  userId !: number;
  animationZoom: boolean = false;
  user: User | null = null;
  headers: string[] = [
    'CasId',
    'Nom',
    'E-mail',
    'Role',
    'Crée le',
    'Mis à jour le',
  ];

  @ViewChild(MessageListComponent) childMessageList!: MessageListComponent;

  constructor(private fb: FormBuilder,
    private messageRgpdService: MessageRgpdService,
    private userIdRgpdService: UserIdRgpdService,
    private route: ActivatedRoute,
    private userAdminService: UserAdminService
  ) { }

  ngOnInit(): void {
    this.loadInput();
    this.userIdRgpdService.setUserId();
    const tmpId = this.route.snapshot.paramMap.get('id');
    if (tmpId) {
      this.userId = parseInt(tmpId);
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

    this.messageRgpdService.fetchNotifViewResetAdmin(this.userId).subscribe((data) => { });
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

  ngOnDestroy(): void {
    this.messageRgpdService.resetMessageList();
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
    if (this.messageValue != '') {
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
}
