import {Component, Input, OnInit} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-date-input',
  template: `
    <div class="mb-4">
      <label class="block text-gray-700 font-bold" [for]="id">{{ label }}
      @if (required) {
          <sup class="required" title="Ce champ est requis" style="color: red; margin-right: 5px;"> * </sup>
        }

      </label>
      <input
        [id]="id" type="date"
        [formControl]="control"
        [value]="value"
        [required]="required"
        class="mr-2 leading-tight"
      />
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
export class DateInputComponent implements OnInit {
  @Input() control!: FormControl;
  @Input() label!: string;
  @Input() id!: string;
  @Input() required!: boolean;
  @Input() value!: string;
  ngOnInit() {
    if (this.id && this.value) {
      setTimeout(() => {
        const input = document.getElementById(this.id) as HTMLInputElement;
        if (input) {
          input.value = new Date(this.value).toISOString().split('T')[0];
        }

      },50)


    }
  }
}
