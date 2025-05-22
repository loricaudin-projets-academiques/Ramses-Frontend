import { AfterViewChecked, Component, Input } from '@angular/core';
import { LoadingComponent } from "../loading/loading.component";
import { initFlowbite } from "flowbite";
import { SubHeaderComponent } from "../sub-header/sub-header.component";
import { MenuItem} from "../../models/menu-item";
import { EdtComponent } from 'app/features/edt/pages/edt/edt.component';

@Component({
  selector: 'app-common-component',
  standalone: true,
  imports: [
    LoadingComponent,
    SubHeaderComponent,
    EdtComponent
  ],
  templateUrl: './common-component.component.html',
  styleUrl: './common-component.component.css'
})
export class CommonComponentComponent implements AfterViewChecked {
  @Input() errorMessage?: string;
  @Input() softErrorMessage?: string;
  @Input() loading = false;
  @Input() softLoading = false;
  @Input() successMessage?: string;
  @Input() titlePage = '';
  @Input() menuItems: MenuItem[] = [];

  editable = false;

  ngAfterViewChecked() {
    initFlowbite();
    const body = document.getElementsByTagName('body')[0];
    if (body && body.classList.contains('overflow-hidden')) {
        body.classList.remove('overflow-hidden');
    }
  }
}
