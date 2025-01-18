import {Component, Input} from '@angular/core';
import {TemplateTableComponent} from "../../../../shared/components/template-table/template-table.component";
import {DatePipe, TitleCasePipe} from "@angular/common";
import {Note} from "../../models/note";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-table-notes',
  standalone: true,
  imports: [
    TemplateTableComponent,
    DatePipe,
    TitleCasePipe,
    RouterLink
  ],
  templateUrl: './table-note.component.html',
  styleUrl: './table-note.component.css'
})
export class TableNoteComponent {
    @Input() notes: Note[] = []
    headers: string[] = [
      'Sujet',
      'Date du test',
      'Date de dépôt',
      'Déposé',
      'Professeur',
    ]
    constructor() {}
}
