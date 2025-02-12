import {Component, OnInit} from '@angular/core';
import {Group} from "../../../../features/groups/models/group";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {CommonFormComponent} from "../../../../shared/components/common-form/common-form.component";
import {AdminAbstractComponent} from "../../../admin-abstract.component";
import {FormGroupAdminComponent} from "../form/form-group-admin.component";

@Component({
  selector: 'app-group-edit-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    CommonFormComponent,
    FormGroupAdminComponent,
  ],
  templateUrl: './edit-group.component.html',
  styleUrl: './edit-group.component.css'
})
export class EditGroupAdminComponent extends AdminAbstractComponent implements OnInit {
  group: Group | undefined;
  id: number | null = null;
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
            this.softLoading = true;
            this.groupAdminService.deleteGroupeById(this.group.id).subscribe({
              next: () => this.router.navigate(['/admin/groups']),
              error: (error) => {
                this.softErrorMessage = error.error.message;
                this.softLoading = false;
              }
            });
          }
        }
      }
    ]
  }
  onUpdateGroup(group: any): void {
    this.router.navigate(['/admin/group', group.id, 'show']);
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
        groupObservable.subscribe({
          next: (group) => {
              this.group = group;
              this.loading = false;
              this.errorMessage = undefined;
            },
          error: (error) => {
            this.errorMessage = error.error.message;
            this.loading = false;
          }
        });
      }
    });
  }
}
