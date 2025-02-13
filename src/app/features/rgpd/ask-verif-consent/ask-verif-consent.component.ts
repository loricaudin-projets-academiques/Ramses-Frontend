import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-ask-verif-consent',
  standalone: true,
  imports: [],
  templateUrl: './ask-verif-consent.component.html',
  styleUrl: './ask-verif-consent.component.css'
})
export class AskVerifConsentComponent {

  @Input()
  displayButton: boolean = false;

  @Input()
  message: String = "";

  @Input()
  nameFirstButton: String = "";

  @Input()
  nameSecondButton: String = "";

  @Output() emitFirstButton = new EventEmitter<void>()
  @Output() emitSecondButton = new EventEmitter<void>()

  popUpIsDisplaying: boolean = false;

  displayPopUp() {
    this.popUpIsDisplaying = true;
  }

  notDisplayPopUp() {
    this.popUpIsDisplaying = false;
  }

  onClickPopup(event: Event) {
    event.stopPropagation();
  }

  onClickOutPopup() {
    this.notDisplayPopUp();
  }

  onClickFirstButton() {
    this.emitFirstButton.emit();
  }

  onClickSecondButton() {
    this.emitSecondButton.emit();
  }

}
