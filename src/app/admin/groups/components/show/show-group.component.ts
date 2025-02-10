import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import {AuthService} from "../../../../core/services/auth.service";
import {GroupAdminService} from "../../services/group-admin.service";
import {Group} from "../../../../features/groups/models/group";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";

@Component({
  selector: 'app-show-group-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    RouterLink
  ],
  templateUrl: './show-group.component.html',
  styleUrl: './show-group.component.css'
})
export class ShowGroupAdminComponent implements OnInit{
  id: number | null = null;
  group: Group | null = null;
  loading: boolean = false;
  errorMessage: string | undefined;
  constructor(
    private route: ActivatedRoute,
    private groupAdminService: GroupAdminService,
    private authService: AuthService,
    private router: Router
  ) {

  }

  ngOnInit() {
    const tmpId = this.route.snapshot.paramMap.get('id');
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
