import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from "@angular/forms";
import {DynamicInputComponent} from "./components/dynamic-input.component";
import {NgForOf, NgIf} from "@angular/common";
import {Field} from "./models/field";
import {InputType} from "./models/TypeInput";

@Component({
  selector: 'app-common-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    DynamicInputComponent,
    NgForOf,
    NgIf,
  ],
  templateUrl: './common-form.component.html',
  styleUrl: './common-form.component.css'
})
export class CommonFormComponent implements OnInit {
    form: FormGroup | undefined;
    @Input() fields!: Field[];
    @Input() submitValue!: string;
    @Input() entityName?: string;
    @Output() pushResultToParent: EventEmitter<FormGroup> = new EventEmitter();
    @Output() inputChanged = new EventEmitter<{
      form: FormGroup;
      input: HTMLInputElement;
    }>();
    constructor(private fb: FormBuilder) {}
    ngOnInit() {
      this.form = this.fb.group(
        this.fields.reduce((acc, field) => {
          const validators = field.required && field.type != InputType.Checkbox ? [Validators.required] : [];
          acc[field.name] = new FormControl(field.default || '', validators);
          field.control = acc[field.name]
          return acc;
        }, {} as { [key: string]: FormControl })
      );
    }

    onInputChange(field: HTMLInputElement) {
      if (this.form) {
        this.inputChanged.emit({
          form: this.form,
          input: field,
        });
      }

    }
    getFormControl(control: AbstractControl | undefined): FormControl {
        return <FormControl<any>>control
    }
    onSubmit() {
      if (this.form && this.form.valid) {
        this.pushResultToParent.emit(this.form);
      }
    }
}
