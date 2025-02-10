import {Component, Input} from "@angular/core";
import {FormControl, ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-checkbox-input',
  template: `
    <div class="mb-4">
      <label class="block text-gray-500 font-bold" [for]="id">
      <input
        [id]="id" type="checkbox"
        [formControl]="control"
        [value]="value"
        [required]="required"
        class="mr-2 leading-tight"
      />
        <span class="text-sm">{{ label }}</span>

        @if (required) {
          <sup class="required" title="Ce champ est requis" style="color: red; margin-right: 5px;"> * </sup>
        }


      </label>
    </div>
  `,
  imports: [
    ReactiveFormsModule
  ],
  standalone: true
})
export class CheckboxInputComponent {
  @Input() control!: FormControl;
  @Input() label!: string;
  @Input() id!: string;
  @Input() required!: boolean;
  @Input() value!: string;
}

