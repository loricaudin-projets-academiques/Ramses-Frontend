import {Component, Input, OnInit} from '@angular/core';
import {User} from "../../../../features/users/models/user";
import {Group} from "../../../../features/groups/models/group";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {Role} from "../../../../features/users/models/role";

@Component({
  selector: 'app-form-user-admin',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './form-user.component.html',
  styleUrl: './form-user.component.css'
})
export class FormUserAdminComponent implements OnInit {
  @Input() user: User | null = null;
  @Input() groups: Group[] = [];

  userForm!: FormGroup;
  roles = Object.values(Role);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      role: [this.user?.role || '', Validators.required],
      group: [this.user?.group?.id || null],
    });
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      const updatedUser = {
        ...this.user,
        role: this.userForm.value.role,
        group: this.groups.find(g => g.id === this.userForm.value.group) || null,
      };

      console.log('Formulaire soumis :', updatedUser);
      // TODO: Envoyer les données mises à jour au backend via un service
    }
  }
}
