import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from 'app/features/users/models/user';
import { UserService } from 'app/features/users/services/user.service';
import { filter } from 'rxjs';
import {TitleCasePipe, UpperCasePipe} from "@angular/common";

@Component({
  selector: 'app-offer-profil',
  standalone: true,
  imports: [FormsModule, UpperCasePipe, TitleCasePipe],
  templateUrl: './offer-profil.component.html',
  styleUrl: './offer-profil.component.css',
})
export class OfferProfilComponent implements OnInit {
  user: User | undefined;
  isEditing = false;
  newDescription = '';

  constructor(private userService: UserService, private http: HttpClient) {}

  ngOnInit(): void {
    this.userService.currentUser$
      .pipe(filter((user) => user !== null))
      .subscribe((user) => {
        this.user = user;
        this.newDescription = user.profileDescription || '';
      });
  }

  toggleEdit() {
    this.isEditing = true;
  }

  saveDescription() {
    if (this.user) {
      this.userService
        .updateUserProfileDescription(this.user.id, this.newDescription)
        .subscribe({
          next: (updatedUser) => {
            if (this.user && updatedUser) {
              this.isEditing = false;
              this.user.profileDescription = updatedUser.profileDescription;
            }
          },
        });
    }
  }
}
