import { Component, Input } from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-select-input',
  template: `
    <div class="mb-4">
      <label class="text-gray-700 text-sm font-bold" [for]="id">{{ label }}</label>

        <select [id]="id" [formControl]="control">
        @for (item of possibleValues; track item) {
          <option [id]="item" [value]="item">{{ item }}</option>
        }
        </select>

      @if (required) {
        <sup class="required" title="Ce champ est requis" style="color: red;"> * </sup>
      }

    </div>
  `,
  styles: `
    input {
      background-clip: padding-box;
      background-color: #fff;
      border: 1px solid #ced4da;
      border-radius: .25rem;
      color: #495057;
      display: block;
      font-size: 1rem;
      line-height: 1.5;
      padding: .375rem .75rem;
      transition: border-color .15s ease-in-out,box-shadow .15s ease-in-out;
      width: 100%;
    }`,
  imports: [
    ReactiveFormsModule
  ],
  standalone: true
})
export class SelectInputComponent {
  @Input() control!: FormControl;
  @Input() label!: string;
  @Input() id!: string;
  @Input() type: string = 'text';
  @Input() required!: boolean;
  @Input() value!: string;
  @Input() possibleValues!: string[];
}
