import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-nb-notification',
  standalone: true,
  imports: [],
  templateUrl: './nb-notification.component.html',
  styleUrl: './nb-notification.component.css'
})
export class NbNotificationComponent {

  @Input()
  nbNotif: number = 0;

}
