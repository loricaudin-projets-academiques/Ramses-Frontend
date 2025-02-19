import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-rgpd-button',
  standalone: true,
  imports: [NgClass],
  templateUrl: './rgpd-button.component.html',
  styleUrl: './rgpd-button.component.css'
})
export class RgpdButtonComponent {

  @Input()
  name: String = 'nameless';

  @Input()
  color: boolean = false;
}
