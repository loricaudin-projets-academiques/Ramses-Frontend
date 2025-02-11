import {Component, OnInit} from '@angular/core';
import {Group} from "../../../../features/groups/models/group";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {AdminAbstractComponent} from "../../../admin-abstract.component";

@Component({
  selector: 'app-show-group-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
  ],
  templateUrl: './show-group.component.html',
  styleUrl: './show-group.component.css'
})
export class ShowGroupAdminComponent extends AdminAbstractComponent implements OnInit{
  id: number | null = null;
  group: Group | null = null;
  constructor(
  ) {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'back',
        link: '/admin/groups',
      },
      {
        side: false,
        type: 'delete',
        onClick: () => {
          if (this.group && confirm('Êtes-vous sûr de vouloir supprimer le groupe ?')) {
            this.groupAdminService.deleteGroupeById(this.group?.id).subscribe(
              (group) => {
                this.router.navigate(['/admin/groups']);
              }
            )
          }
        }
      },
      {
        side: false,
        type: 'edit',
        onClick: () => {
          if (this.group) {
            this.router.navigate(['/admin/group', this.group.id, 'edit']);
          }
        }
      }
    ]
  }

  ngOnInit() {
    const tmpId = this.activatedRoute.snapshot.paramMap.get('id');
    this.group = null;
    this.loading = true;
    this.errorMessage = undefined;
    if (tmpId) {
      this.id = parseInt(tmpId);
      if (isNaN(this.id)) {
        this.id = null;
        this.router.navigate(['/']);
      }
    }
    this.groupAdminService.getGroupById(this.id).subscribe(
        group => {
          this.group = group;
          this.loading = false;
          this.errorMessage = undefined;
        },
        error => {
          this.authService.getNotConnectedUser(error);
          this.group = null;
          this.loading = false;
          this.errorMessage = this.authService.getErrorMessage(error);
          console.error('Erreur lors du chargement des notes:', error);
        }
    )
    }
}
