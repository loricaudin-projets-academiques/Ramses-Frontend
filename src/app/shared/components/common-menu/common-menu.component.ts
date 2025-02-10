import {Component, Input} from '@angular/core';
import {MenuItem} from "../../models/menu-item";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-common-menu',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './common-menu.component.html',
  styleUrl: './common-menu.component.css'
})
export class CommonMenuComponent {
    @Input() menuItems: MenuItem[] = [];
}
