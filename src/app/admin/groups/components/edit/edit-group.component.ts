import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {GroupAdminService} from "../../services/group-admin.service";
import {Group} from "../../../../features/groups/models/group";
import {FormGroupAdminComponent} from "../form/form-group.component";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {AuthService} from "../../../../core/services/auth.service";
import {AdminService} from "../../../admin.service";
import {UserService} from "../../../../features/users/services/user.service";

@Component({
  selector: 'app-group-edit-admin',
  standalone: true,
  imports: [
    FormGroupAdminComponent,
    CommonComponentComponent,
  ],
  templateUrl: './edit-group.component.html',
  styleUrl: './edit-group.component.css'
})
export class EditGroupAdminComponent implements OnInit {
  loading: boolean = false;
  group: Group | undefined;
  errorMessage: string | undefined;
  id: number | null = null;
  constructor(
      private route: ActivatedRoute,
      private groupAdminService: GroupAdminService,
      private router: Router,
      private authService: AuthService,
      private adminService: AdminService,
      private userService: UserService,
    ) {
  }
  getEditGroup(event: Group | null) {
      this.router.navigate(['/admin/groups'])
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
      const groupId = this.route.snapshot.paramMap.get('id');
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
