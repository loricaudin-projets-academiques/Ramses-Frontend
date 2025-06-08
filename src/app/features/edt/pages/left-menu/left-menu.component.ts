import { Component, Signal, signal, WritableSignal, computed } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { Role } from 'app/features/users/models/role';
import { RoleService } from 'app/features/users/services/roles.service';
import { UserService } from 'app/features/users/services/user.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-left-menu',
  standalone: true,
  imports: [RouterLink, RouterOutlet, RouterModule],
  templateUrl: './left-menu.component.html',
  styleUrl: './left-menu.component.css'
})
export class LeftMenuComponent {

  private user = this.userService.getCurrentUser()
  private roles: WritableSignal<Role[]> = signal([])

  public isAdmin: Signal<boolean> = computed(()=>{
    return this.roles().findIndex(role => role.name == 'Admin'|| role.name == 'Gestionnaire edt') >=0
  })

  public isProf: Signal<boolean> = computed(()=>{
    return this.roles().findIndex(role => role.name == 'Professeur') >=0
  })

  public isDeleg: Signal<boolean> = computed(()=>{
    return this.roles().findIndex(role => role.name == 'Délégué') >=0

  })

  constructor(
    private roleService: RoleService,
    private userService: UserService
  ) {
    console.log(this.user)
    if (this.user) {

      firstValueFrom(this.roleService.getAllRolesByUserId(this.user.id)).then(
        (res) => {
          console.log(res)
          this.roles.set(res)
        }
      )
      
    }
  }

}
