import { Component, Input } from '@angular/core';
import { MessageRgpdModel } from '../../models/message-rgpd.model';
import { NgClass } from '@angular/common';
@Component({
  selector: 'app-received-message',
  standalone: true,
  imports: [NgClass],
  templateUrl: './received-message.component.html',
  styleUrl: './received-message.component.css'
})
export class ReceivedMessageComponent {

  @Input()
  message !: MessageRgpdModel;

  @Input()
  time: number = 0;

  @Input()
  state: boolean = false;

  displayMessage: boolean = false;

  ngOnInit(): void {
    setTimeout(() => {
      this.displayMessage = true;
    }, this.time);
  }

  srcPP: String = "icon/chat.png";

}
