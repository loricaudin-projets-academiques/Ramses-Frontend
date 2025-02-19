import {Component, Input} from '@angular/core';
import {CommonMenuComponent} from "../common-menu/common-menu.component";
import {MenuItem} from "../../models/menu-item";

@Component({
  selector: 'app-sub-header',
  standalone: true,
  imports: [
    CommonMenuComponent
  ],
  templateUrl: './sub-header.component.html',
  styleUrl: './sub-header.component.css'
})
export class SubHeaderComponent {
  @Input() menuItems: MenuItem[] = [];
  @Input() titlePage: string = '';
}
