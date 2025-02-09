import { Component, Input } from '@angular/core';
import { MessageRgpdModel } from '../../models/message-rgpd.model';

@Component({
  selector: 'app-sended-message',
  standalone: true,
  imports: [],
  templateUrl: './sended-message.component.html',
  styleUrl: './sended-message.component.css'
})
export class SendedMessageComponent {

  @Input()
  message !: MessageRgpdModel;

  srcPP: string = "icon/profil.png";
}
