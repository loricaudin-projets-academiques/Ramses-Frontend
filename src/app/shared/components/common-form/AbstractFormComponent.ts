import {Field} from "./models/field";
import {Component, EventEmitter, Input, Output} from "@angular/core";
@Component({
  standalone: true,
  template: `

  `
})
export class AbstractFormComponent {
  fields:Field[] = [];
  nbInputs: number = 0;
  submitValue: string = "Ajouter";
  @Input() type: 'update' | 'create' = 'create'
  @Output() changeLoading: EventEmitter<boolean> = new EventEmitter();
  @Output() errorMessage: EventEmitter<string | undefined> = new EventEmitter();
  @Output() successMessage: EventEmitter<string | undefined> = new EventEmitter();
  @Output() updated: EventEmitter<any> = new EventEmitter();
}
