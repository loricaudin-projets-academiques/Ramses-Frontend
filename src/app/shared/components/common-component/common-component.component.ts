import {AfterViewChecked, Component, Input} from '@angular/core';
import { LoadingComponent } from "../loading/loading.component";
import {initFlowbite} from "flowbite";

@Component({
  selector: 'app-common-component',
  standalone: true,
  imports: [
    LoadingComponent
  ],
  templateUrl: './common-component.component.html',
  styleUrl: './common-component.component.css'
})
export class CommonComponentComponent implements AfterViewChecked {
  @Input() errorMessage?: string;
  @Input() loading: boolean = false;
  @Input() successMessage?: string;

  ngAfterViewChecked() {
    initFlowbite();
  }
}
