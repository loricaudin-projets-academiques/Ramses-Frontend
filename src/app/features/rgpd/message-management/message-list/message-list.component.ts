import { Component, Input, ElementRef, ViewChild, Output, EventEmitter } from '@angular/core';
import { MessageRgpdModel } from '../../models/message-rgpd.model';
import { ReceivedMessageComponent } from '../received-message/received-message.component';
import { SendedMessageComponent } from '../sended-message/sended-message.component';
import { MessageRgpdService } from '../../services/message-rgpd/message-rgpd.service';

@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [ReceivedMessageComponent, SendedMessageComponent],
  templateUrl: './message-list.component.html',
  styleUrl: './message-list.component.css'
})
export class MessageListComponent {
  @Input()
  messages !: MessageRgpdModel[];

  @Input()
  userId !: string;

  @Input()
  state: boolean = false;

  @Output()
  resetNotifMessage = new EventEmitter<void>;

  timer: number = 0;
  incrementationTimer: number = 600;

  @ViewChild('scrollChat') private chatBox!: ElementRef;
  constructor(private messageRgpdService: MessageRgpdService) { }

  ngOnInit(): void {
    this.messageRgpdService.fetchNotifViewResetForUser(this.userId).subscribe(data => { });
    setTimeout(() => {
      this.resetNotifMessage.emit();
    }, 400)
  }

  ngAfterViewInit() {
    this.scrollToBottom();
  }

  scrollToBottom() {
    setTimeout(() => {
      this.chatBox.nativeElement.scrollTop = this.chatBox.nativeElement.scrollHeight;
    }, 200);
  }

  public getTimer(order: number): number {
    return order * this.incrementationTimer;
  }

}
