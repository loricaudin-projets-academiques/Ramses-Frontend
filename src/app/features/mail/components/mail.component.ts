import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-mail',
  templateUrl: './mail.component.html',
  styleUrls: ['./mail.component.css'],
  standalone: true,
  imports: [RouterOutlet, RouterLink]
})
export class MailComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
}
