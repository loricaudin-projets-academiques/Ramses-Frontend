import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { MessageRgpdModel } from '../../models/message-rgpd.model';
import { MessageRgpdService } from '../../services/message-rgpd/message-rgpd.service';
import { UserIdRgpdService } from '../../services/user-id-rgpd/user-id-rgpd.service';
import { Subscription } from 'rxjs';
import { MessageListComponent } from '../message-list/message-list.component';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-user-support-rgpd',
  standalone: true,
  imports: [MessageListComponent, ReactiveFormsModule, NgClass],
  templateUrl: './user-support-rgpd.component.html',
  styleUrl: './user-support-rgpd.component.css'
})
export class UserSupportRgpdComponent {

  messages: MessageRgpdModel[] = [];
  srcImgChat: String = "icon/chat.png";
  srcImgCross: String = "icon/cross.png";
  srcImgSend: String = "icon/send.png";
  stateButton: boolean = false;
  subscription !: Subscription;
  userId !: number;
  loader: boolean = true;
  formGroup!: FormGroup;
  messageValue: string = '';
  displayError: boolean = false;
  hasBeenHover: boolean = false;
  buttonIsClicked: boolean = false;
  openMessageFirstTime: boolean = false;

  @ViewChild(MessageListComponent) childMessageList!: MessageListComponent;

  constructor(private messageRgpdService: MessageRgpdService,
    private userIdRgpdService: UserIdRgpdService,
    private fb: FormBuilder
  ) { }

  ngOnInit(): void {
    this.loadInput();
    this.userIdRgpdService.setUserId();
    this.subscription = this.userIdRgpdService.getUserId().subscribe((data) => {
      this.userId = data;
      if (data >= 0) {
        this.messageRgpdService.resetMessageList();
        this.messageRgpdService.fetchAllMessagesForNormalUser(data).subscribe((dataMessage) => {
          this.loader = false;
          this.messages = dataMessage;
        });
      }
    });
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
      this.messageRgpdService.fetchSendMessageFromNormalUser(this.userId, this.messageValue).subscribe((data) => {
        this.loadInput();
        if (data.state) {
          this.messageRgpdService.addMessage(data.value);
          this.childMessageList.scrollToBottom();
        } else {
          this.displayError = !this.displayError;
        }
      });
    }
  }

  public buttonIsHover(): void {
    this.hasBeenHover = true;
  }

  public onClickButton(): void {
    if (this.buttonIsClicked) {
      this.buttonIsClicked = false;
    } else {
      this.buttonIsClicked = true;
    }
    this.openMessageFirstTime = true;
  }
}
