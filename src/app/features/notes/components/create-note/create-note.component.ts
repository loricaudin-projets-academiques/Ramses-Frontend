import { Component, OnInit } from '@angular/core';
import { CommonComponentComponent } from '../../../../shared/components/common-component/common-component.component';

@Component({
  selector: 'app-create-note',
  standalone: true,
  imports: [CommonComponentComponent],
  templateUrl: './create-note.component.html',
  styleUrl: './create-note.component.css'
})
export class CreateNoteComponent implements OnInit {
  loading: boolean = true;

  ngOnInit() {
    this.loading = false;
  }
}
