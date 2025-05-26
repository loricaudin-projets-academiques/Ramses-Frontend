import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { FormControl } from '@angular/forms';
import {InputType} from "../models/TypeInput";
import {CheckboxInputComponent} from "./combobox-input.component";
import {NgSwitch, NgSwitchCase, NgSwitchDefault} from "@angular/common";
import {TextInputComponent} from "./text-input.component";
import {SelectInputComponent} from "./select-input.component";
import {Option} from "../models/option";
import { DateInputComponent } from './date-input.component';
import {NumberInputComponent} from "./number-input.component";
import {TextAreaInputComponent} from "./text-area-input.component";
import { FileInputComponent } from './file-input.component';

@Component({
  selector: 'app-dynamic-input',
  template: `
    <ng-container [ngSwitch]="type">
      <app-text-input
        *ngSwitchCase="InputType.Text"
        [control]="control"
        [label]="label"
        [id]="id"
        [required]="required"
        [value]="value"
        (change)="onChange($event)"
      ></app-text-input>
      <app-text-input
        *ngSwitchCase="InputType.Password"
        [control]="control"
        [label]="label"
        [id]="id"
        type="password"
        [required]="required"
        [value]="value"
        (change)="onChange($event)"
      ></app-text-input>
      <app-checkbox-input
        *ngSwitchCase="InputType.Checkbox"
        [control]="control"
        [label]="label"
        [id]="id"
        [required]="required"
        [value]="value"
        (change)="onChange($event)"
      ></app-checkbox-input>
      <app-select-input
        *ngSwitchCase="InputType.Select"
        [control]="control"
        [label]="label"
        [id]="id"
        [required]="required"
        [value]="value"
        [options]="options"
        (change)="onChange($event)"
      ></app-select-input>
      <app-date-input
        *ngSwitchCase="InputType.Date"
        [control]="control"
        [label]="label"
        [id]="id"
        [required]="required"
        [value]="value"
        (change)="onChange($event)"
      ></app-date-input>
      <app-number-input
        *ngSwitchCase="InputType.Number"
        [control]="control"
        [label]="label"
        [id]="id"
        [required]="required"
        [value]="value"
        (change)="onChange($event)"
      ></app-number-input>
      <app-file-input
        *ngSwitchCase="InputType.File"
        [label]="label"
        [control]="control"
        [value]="value"
        [id]="id"
        [required]="required"
        (fileChanged)="onChangeFile($event)"
      ></app-file-input>
      <app-text-area-input
        *ngSwitchCase="InputType.Textarea"
        [control]="control"
        [label]="label"
        [id]="id"
        [required]="required"
        [value]="value"
        (change)="onChange($event)"
      >

      </app-text-area-input>
      <div *ngSwitchDefault>Type d'input non pris ou pas en encore pris en charge : {{ type }}</div>
    </ng-container>
  `,
  imports: [
    CheckboxInputComponent,
    TextInputComponent,
    NgSwitch,
    NgSwitchCase,
    NgSwitchDefault,
    TextInputComponent,
    TextInputComponent,
    DateInputComponent,
    FileInputComponent,
    SelectInputComponent,
    NumberInputComponent,
    TextAreaInputComponent,
  ],
  standalone: true
})
export class DynamicInputComponent {
  @Input() control!: FormControl;
  @Input() type!: InputType;
  @Input() label!: string;
  @Input() id!: string;
  @Input() required!: boolean;
  @Input() value!: string;
  @Input() options?: Option[];
  @Input() detectChanges?: boolean = false;
  InputType = InputType;

  @Output() inputChanged = new EventEmitter<HTMLInputElement>();

  onChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.inputChanged.emit(target);
  }

  onChangeFile(value: any) {
    this.inputChanged.emit(value);
  }
}
