import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EdtComponent } from '../edt/edt.component';
import { ResourceListsComponent } from '../resource-lists/resource-lists.component';
import { EdtBaseComponent } from '../edt-calendar-base/edt-calendar-base.component';

@Component({
  selector: 'app-main-edt',
  standalone: true,
  imports: [RouterLink, EdtComponent, ResourceListsComponent, EdtBaseComponent],
  templateUrl: './main-edt.component.html',
  styleUrl: './main-edt.component.css'
})
export class MainEdtComponent {

  editable = false;

  selectedCalendar: any[]|undefined;

  toggleEditable() {
    console.log(this.editable)
    this.editable = !this.editable;
  }

  setSelectedCalendar(events: any[]) {
    this.selectedCalendar = events
  }

}
