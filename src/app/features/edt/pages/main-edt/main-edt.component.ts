import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EdtComponent } from '../edt/edt.component';

@Component({
  selector: 'app-main-edt',
  standalone: true,
  imports: [RouterLink, EdtComponent],
  templateUrl: './main-edt.component.html',
  styleUrl: './main-edt.component.css'
})
export class MainEdtComponent {

  editable = false;

  toggleEditable() {
    console.log(this.editable)
    this.editable = !this.editable;
  }

}
