import {AfterViewChecked, Component, Input} from '@angular/core';
import { LoadingComponent } from "../loading/loading.component";
import {initFlowbite} from "flowbite";
import {SubHeaderComponent} from "../sub-header/sub-header.component";
import {MenuItem} from "../../models/menu-item";

@Component({
  selector: 'app-common-component',
  standalone: true,
  imports: [
    LoadingComponent,
    SubHeaderComponent
  ],
  templateUrl: './common-component.component.html',
  styleUrl: './common-component.component.css'
})
export class CommonComponentComponent implements AfterViewChecked {
  @Input() errorMessage?: string;
  @Input() loading: boolean = false;
  @Input() softLoading: boolean = false;
  @Input() successMessage?: string;
  @Input() titlePage: string = '';
  @Input() menuItems: MenuItem[] = [];
  @Input() errorFormMessage?: string;
  ngAfterViewChecked() {
    initFlowbite();
  }
}
