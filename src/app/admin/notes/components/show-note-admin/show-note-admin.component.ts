import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { User } from '../../../../features/users/models/user';
import { MenuItem } from '../../../../shared/models/menu-item';
import { UserAdminService } from '../../../users/services/user-admin.service';
import { DatePipe } from '@angular/common';
import { CommonComponentComponent } from '../../../../shared/components/common-component/common-component.component';
import { NoteAdminService } from '../../services/note-admin.service';
import { Note } from '../../../../features/notes/models/note';

@Component({
  selector: 'app-show-note-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    DatePipe,
    RouterLink
  ],
  templateUrl: './show-note-admin.component.html',
  styleUrl: './show-note-admin.component.css'
})
export class ShowNoteAdminComponent implements OnInit {
  id: number | null = null;
  note: Note | null = null;
  loading: boolean = false;
  errorMessage: string | undefined;
  menuItems: MenuItem[] = [
    {
      side: false,
      type: 'back',
      link: '/admin/notes',
    },
    {
      side: false,
      type: 'delete',
      onClick: () => {
        if (this.note && confirm('Êtes-vous sûr de vouloir supprimer la note ?')) {
          /*
          this.userAdminService.deleteUserById(this.user?.id).subscribe(
            (user: User) => {
              this.router.navigate(['/admin/users']);
            }
          )
            */
        }
      }
    },
    {
      side: false,
      type: 'edit',
      onClick: () => {
        if (this.note) {
          this.router.navigate(['/admin/note', this.note.id, 'edit']);
        }
      }
    }
  ]
  constructor(
    private route: ActivatedRoute,
    private userAdminService: UserAdminService,
    private authService: AuthService,
    private router: Router,
    private noteAdminService: NoteAdminService
  ) {

  }
  ngOnInit() {
    const tmpId = this.route.snapshot.paramMap.get('id');
    this.note = null;
    this.loading = true;
    this.errorMessage = undefined;
    if (tmpId) {
      this.id = parseInt(tmpId);
      if (isNaN(this.id)) {
        this.id = null;
        this.router.navigate(['/']);
      }
    }

    if (this.id) {
      this.noteAdminService.getNoteById(this.id).subscribe(note => {
        this.note = note;
        this.loading = false;
        this.errorMessage = undefined;
      },
      error => {
        this.authService.getNotConnectedUser(error);
        this.note = null;
        this.loading = false;
        this.errorMessage = this.authService.getErrorMessage(error);
        console.error('Erreur lors du chargement des notes:', error);
      }
      )
    }
  }
}
