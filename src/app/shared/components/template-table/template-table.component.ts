import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-template-table',
  standalone: true,
  imports: [],
  templateUrl: './template-table.component.html',
  styleUrl: './template-table.component.css'
})
export class TemplateTableComponent {
  @Input() headers: string[] = []
  @Input() displayAction: boolean = true;
}
