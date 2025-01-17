import {Component, Input, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {NoteService} from "../../services/note.service";
import {Note} from "../../models/note";
import {DatePipe, TitleCasePipe} from "@angular/common";

@Component({
  selector: 'app-note',
  standalone: true,
  imports: [
      DatePipe,
      TitleCasePipe
  ],
  templateUrl: './note.component.html',
  styleUrl: './note.component.css'
})
export class NoteComponent {
    @Input() note?: Note;
    @Input() details?: boolean;
    @Input() editing?: boolean;
}
