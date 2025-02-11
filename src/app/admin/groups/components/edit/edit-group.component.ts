import {Component, OnInit} from '@angular/core';
import {Group} from "../../../../features/groups/models/group";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {CommonFormComponent} from "../../../../shared/components/common-form/common-form.component";
import {Field} from "../../../../shared/components/common-form/models/field";
import {InputType} from "../../../../shared/components/common-form/models/TypeInput";
import {FormGroup} from "@angular/forms";
import {AdminAbstractComponent} from "../../../admin-abstract.component";

@Component({
  selector: 'app-group-edit-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    CommonFormComponent,
  ],
  templateUrl: './edit-group.component.html',
  styleUrl: './edit-group.component.css'
})
export class EditGroupAdminComponent extends AdminAbstractComponent implements OnInit {
  group: Group | undefined;
  id: number | null = null;
  fields:Field[] = []
  constructor() {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'save',
        onClick: () => {
          const submit = document.getElementById('groupsubmit');
          if (submit) {
            submit.click();
          }
        }
      },
      {
        side: false,
        type: 'delete',
        onClick: () => {
          if (this.group && confirm('Êtes-vous sûr de vouloir supprimer le groupe ?')) {

            this.groupAdminService.deleteGroupeById(this.group.id).subscribe(
              (group) => {
                this.router.navigate(['/admin/groups']);
              }
            )
          }
        }
      }
    ]
  }
  onSubmit(form: FormGroup) {
    if (form.valid && this.group && this.group.id) {
      this.loading = true;
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^group-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      this.groupAdminService.updateGroupeById(this.group.id, cleanedValues).subscribe(
        groupe => {
          this.router.navigate(['/admin/groups'])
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
  ngOnInit() {
    this.loading = true;
    this.id = null;
    this.group = undefined;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
     this.adminService.checkPermissions(user);
      const groupId = this.activatedRoute.snapshot.paramMap.get('id');
      if (groupId) {
        this.id = parseInt(groupId);
        if (isNaN(this.id)) {
          this.id = null;
          this.errorMessage = 'Mauvais ID';
          this.loading = false;
        }
      }
      const groupObservable = this.groupAdminService.getGroupById(this.id);
      if (groupObservable) {
        groupObservable.subscribe(
          (group: Group) => {
            this.group = group;
            const options = this.adminService.getSemesterOptions();

            this.fields.push(
              {
                name: "group-name",
                type: InputType.Text,
                label: "Nom",
                required: true,
                default: group.name,
                detectChanges: false,
              },
              {
                name: "group-semester",
                type: InputType.Select,
                label: "Semestre",
                required: true,
                default: group.semester,
                options: options,
                detectChanges: false,
              },
            )
            this.loading = false;
            this.errorMessage = undefined;
          },
          (error: any) => {
            const notConnected = this.authService.getNotConnectedUser(error);
            if (notConnected) {
              notConnected.subscribe(user => {
                this.userService.setCurrentUser(user);
                window.location.reload();
              })
            } else {
              this.errorMessage = error.message;
              this.loading = false;
              console.error('Erreur lors du chargement du group:', error);
            }
          }
        )
      }
    });
  }
}
