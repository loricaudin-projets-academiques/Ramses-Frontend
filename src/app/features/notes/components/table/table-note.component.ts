import {Component} from '@angular/core';
import {AbstractTableNoteComponent} from "../abstract-table/abstract-table-note.component";
import {DatePipe, NgClass, NgIf, TitleCasePipe} from "@angular/common";
import {TemplateTableComponent} from "../../../../shared/components/template-table/template-table.component";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-table-note',
  standalone: true,
  imports: [
    DatePipe,
    NgIf,
    TemplateTableComponent,
    TitleCasePipe,
    RouterLink,
    NgClass
  ],
  templateUrl: './table-note.component.html',
  styleUrl: './table-note.component.css'
})
export class TableNoteComponent extends AbstractTableNoteComponent{

}
