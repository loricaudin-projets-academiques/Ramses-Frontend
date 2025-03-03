import {Component, Input} from "@angular/core";
import {FormControl, ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-number-input',
  template: `
    <div class="mb-4">
      <label class="text-gray-700 text-sm font-bold" [for]="id">{{ label }}</label>
      @if (required) {
        <sup class="required" title="Ce champ est requis" style="color: red;"> * </sup>
      }
      <div>
        <input
          [id]="id"
          [formControl]="control"
          type="number"
          [required]="required"
          [value]="value"
          class="shadow mt-2 appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        />
      </div>

    </div>
  `,
  imports: [
    ReactiveFormsModule
  ],
  standalone: true
})
export class NumberInputComponent {
  @Input() control!: FormControl;
  @Input() label!: string;
  @Input() id!: string;
  @Input() required!: boolean;
  @Input() value!: string;
}

