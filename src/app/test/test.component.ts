import {Component, OnInit} from '@angular/core';
import {CommonFormComponent} from "../shared/components/common-form/common-form.component";
import {InputType} from "../shared/components/common-form/models/TypeInput";
import {FormControl, FormGroup} from "@angular/forms";
import {Field} from "../shared/components/common-form/models/field";

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [
    CommonFormComponent
  ],
  templateUrl: './test.component.html',
  styleUrl: './test.component.css'
})
export class TestComponent {
    fields:Field[] = [
      {
        name: "user-nom",
        type: InputType.Text,
        label: "nom",
        required: true,
        default: "Ardoin"
      },
      {
        name: "user-checkbox",
        type: InputType.Checkbox,
        label: "checkbox",
        required: true,
        default: true
      },
    ]
    constructor() {}

    test(form: FormGroup) {
      console.log(form.value)
    }
}
