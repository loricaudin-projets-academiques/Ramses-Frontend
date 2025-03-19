import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EditEdtComponent } from '../edit-edt/edit-edt.component';

@Component({
  selector: 'app-main-edt',
  standalone: true,
  imports: [RouterLink, EditEdtComponent],
  templateUrl: './main-edt.component.html',
  styleUrl: './main-edt.component.css'
})
export class MainEdtComponent {

}
