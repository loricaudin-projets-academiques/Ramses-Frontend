import {Component, Input, OnInit} from '@angular/core';
import { FormControl } from '@angular/forms';
import {InputType} from "../models/TypeInput";
import {CheckboxInputComponent} from "./combobox-input.component";
import {NgSwitch, NgSwitchCase, NgSwitchDefault} from "@angular/common";
import {TextInputComponent} from "./text-input.component";
import {SelectInputComponent} from "./select-input.component";
import {Option} from "../models/option";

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
      ></app-text-input>
      <app-text-input
        *ngSwitchCase="InputType.Password"
        [control]="control"
        [label]="label"
        [id]="id"
        type="password"
        [required]="required"
        [value]="value"
      ></app-text-input>
      <app-checkbox-input
        *ngSwitchCase="InputType.Checkbox"
        [control]="control"
        [label]="label"
        [id]="id"
        [required]="required"
        [value]="value"
      ></app-checkbox-input>
      <app-select-input
        *ngSwitchCase="InputType.Select"
        [control]="control"
        [label]="label"
        [id]="id"
        [required]="required"
        [value]="value"
        [options]="options"
      ></app-select-input>
      <div *ngSwitchDefault>Type d'input non pris en charge : {{ type }}</div>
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
    SelectInputComponent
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

  InputType = InputType;
}
