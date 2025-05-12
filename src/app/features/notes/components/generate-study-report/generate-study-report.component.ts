import { Component, OnInit } from '@angular/core';
import { CommonComponentComponent } from '@shared/components/common-component/common-component.component';
import { AbstractComponent } from '@shared/components/common-component/abstract/abstract.component';
import { Note } from '../../models/note';
import { User } from '../../../users/models/user';
import { NoteService } from '../../services/note.service';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-generate-study-report',
  standalone: true,
  imports: [
    CommonComponentComponent,
  ],
  templateUrl: './generate-study-report.component.html',
  styleUrl: './generate-study-report.component.css',
})
export class GenerateStudyReportComponent extends AbstractComponent implements OnInit {
  user!: User;
  note: Note | undefined;
  id: number | null  = null;

  constructor(
    private noteService: NoteService,
    private userService: UserService,
  ) {
    super();
  }

  ngOnInit() {
    console.log('generate-study-report');

    this.getCurrentUser();
  }

  getCurrentUser() {
    this.userService.currentUser$.pipe(
      filter(user => user !== null),
    ).subscribe(user => {
      this.id = null;
      this.note = undefined;
      this.loading = true;
      this.user = user;
    })
  }
}
