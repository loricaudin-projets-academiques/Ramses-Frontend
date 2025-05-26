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
  name = 'nameless';

  @Input()
  color = false;

  @Input()
  disabled = false;
}
