import {Component, Input} from '@angular/core';
import {MenuItem} from "../../models/menu-item";
import {RouterLink} from "@angular/router";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-common-menu',
  standalone: true,
  imports: [
    RouterLink,
    NgIf
  ],
  templateUrl: './common-menu.component.html',
  styleUrl: './common-menu.component.css'
})
export class CommonMenuComponent {
    @Input() menuItems: MenuItem[] = [];
}
