import {Component, Input} from '@angular/core';
import {LoadingComponent} from "../loading/loading.component";

@Component({
  selector: 'app-common-component',
  standalone: true,
  imports: [
    LoadingComponent
  ],
  templateUrl: './common-component.component.html',
  styleUrl: './common-component.component.css'
})
export class CommonComponentComponent {
    @Input() errorMessage?: string;
    @Input() loading: boolean = false;
}
