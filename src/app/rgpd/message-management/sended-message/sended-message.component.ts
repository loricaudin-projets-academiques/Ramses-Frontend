import { Component, Input } from '@angular/core';
import { MessageRgpdModel } from '../../models/message-rgpd.model';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-sended-message',
  standalone: true,
  imports: [NgClass],
  templateUrl: './sended-message.component.html',
  styleUrl: './sended-message.component.css'
})
export class SendedMessageComponent {

  @Input()
  message !: MessageRgpdModel;

  @Input()
  state: boolean = false;

  srcPP: string = "icon/profil.png";
}
