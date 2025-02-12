import {Component, EventEmitter, Input, OnChanges, Output, SimpleChanges} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {Group} from "../../../../features/groups/models/group";
import {GroupAdminService} from "../../services/group-admin.service";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {AuthService} from "../../../../core/services/auth.service";

@Component({
  selector: 'app-form-group-admin',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonComponentComponent,
  ],
  templateUrl: './form-group.component.html',
  styleUrl: './form-group.component.css'
})
export class FormGroupAdminComponent implements OnChanges {
  groupForm: FormGroup;
  loading: boolean = false;
  errorMessage: string | undefined;
  @Input() submitName: string = 'Ajouter'
  @Input() group?: Group;
  @Output() groupChange: EventEmitter<Group | null> = new EventEmitter();
  constructor(
    private fb: FormBuilder,
    private groupService: GroupAdminService,
    private authService: AuthService,
  ) {
    this.groupForm = this.fb.group({
      name: ['', Validators.required],
    });

    console.log(this.groupForm)
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['group'] && this.group) {
      this.groupForm.patchValue(this.group);
    }
  }
  onSubmit() {

    if (this.groupForm.valid) {
      this.loading = true;
      let groupObservable = this.groupService.createGroupe(this.groupForm.value)
      if (this.group && this.group.id) {
        groupObservable = this.groupService.updateGroupeById(this.group.id, this.groupForm.value)
      }
      groupObservable.subscribe(
        groupe => {
          this.loading = false;
          this.errorMessage = undefined;
          this.groupChange.emit(groupe);
        },
        error => {
          this.authService.getNotConnectedUser(error);
          this.loading = false;
          this.errorMessage = error.error.message;
          console.error('Erreur lors de l\'édition d\'un groupe : ', error);

        }
      );
    } else {
        this.errorMessage = 'Formulaire invalide';
    }
  }
}
