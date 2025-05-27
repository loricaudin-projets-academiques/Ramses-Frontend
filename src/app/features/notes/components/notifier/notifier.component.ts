import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { NoteService } from '../../services/note.service';
import { UserService } from '../../../users/services/user.service';
import { Note } from '../../models/note';
import { User } from '../../../users/models/user';
import { Router } from '@angular/router';
import { AccessService } from 'app/features/users/services/access.service';
import { AccessEnum } from 'app/features/users/models/access.enum';

@Component({
  selector: 'app-notifier',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './notifier.component.html',
  styleUrl: './notifier.component.css',
})
export class NotifierComponent implements OnInit {
  notes: Note[] = [];
  showNotifications = false;
  AccessEnum = AccessEnum;

  constructor(
    private noteService: NoteService,
    private userService: UserService,
    private accessService: AccessService,
    private router: Router
  ) {}

  ngOnInit() {
    this.userService.currentUser$.subscribe((user: User | null) => {
      if (user) {
        this.accessService
          .checkPermission(user.id, AccessEnum.default)
          .subscribe({
            next: (value: boolean) => {
              this.noteService.getNotesOfTeacher(user.id).subscribe((notes) => {
                this.notes = notes;
              });
            },
          });
      }
    });
  }

  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
  }

  redirectToTable() {
    this.router.navigate(['/notes']);
  }

  isPastDepositDate(
    depositDateTime: string | Date,
    isDeposited: boolean
  ): boolean {
    if (isDeposited) {
      return false;
    }
    return new Date(depositDateTime) < new Date();
  }

  isEcheanceProche(
    depositDateTime: string | Date,
    isDeposited: boolean
  ): boolean {
    if (isDeposited) {
      return false;
    }

    const diffJours = Math.round(
      (new Date(depositDateTime).getTime() - new Date().getTime()) /
        (1000 * 3600 * 24)
    );

    return diffJours <= 20 && diffJours > 0;
  }
}
