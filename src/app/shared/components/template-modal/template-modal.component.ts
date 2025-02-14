import {Component, Input} from '@angular/core';
import {MenuItem} from "../../models/menu-item";
import {CommonMenuComponent} from "../common-menu/common-menu.component";
import {NgClass, NgStyle} from "@angular/common";

@Component({
  selector: 'app-template-modal',
  standalone: true,
  imports: [
    CommonMenuComponent,
    NgStyle
  ],
  templateUrl: './template-modal.component.html',
  styleUrl: './template-modal.component.css'
})
export class TemplateModalComponent {
  @Input() labelButton = 'Afficher'
  @Input() title = 'Modal'
  @Input() btnHide = false
  @Input() menuItems: MenuItem[] = [];
}
