import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, NavigationEnd, Router} from "@angular/router";
import {GroupService} from "../../services/group.service";
import {Group} from "../../models/group";
import {FormGroupComponent} from "../form/form-group.component";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {AuthService} from "../../../../core/services/auth.service";
import {AdminService} from "../../../../shared/services/admin.service";
import {initFlowbite} from "flowbite";
import {UserService} from "../../../users/services/user.service";
import {filter} from "rxjs";

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [
    FormGroupComponent,
    CommonComponentComponent,
  ],
  templateUrl: './edit-group.component.html',
  styleUrl: './edit-group.component.css'
})
export class EditGroupComponent implements OnInit {
  loading: boolean = false;
  group: Group | undefined;
  errorMessage: string | undefined;
  id: number | null = null;
  constructor(
      private route: ActivatedRoute,
      private groupService: GroupService,
      private router: Router,
      private authService: AuthService,
      private adminService: AdminService,
      private userService: UserService,
    ) {
  }
  getEditGroup(event: Group | null) {
      this.router.navigate(['/groups'])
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
      const groupObservable = this.groupService.getGroupById(this.id);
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
