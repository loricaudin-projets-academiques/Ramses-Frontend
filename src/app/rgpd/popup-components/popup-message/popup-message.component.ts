import { AbstractPopup } from '../abstract-popup';
import { Component } from '@angular/core';


@Component({
  selector: 'app-popup-message',
  standalone: true,
  imports: [],
  templateUrl: './popup-message.component.html',
  styleUrls: ['./popup-message.component.css', '../../styles/popup.css']
})
export class PopupMessageComponent extends AbstractPopup {

  srcImageCross: String = 'icon/cross.png';

}
