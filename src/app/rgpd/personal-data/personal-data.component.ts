import { Component } from '@angular/core';
import { PersonalDataRgpdModel } from '../models/personel-data-rgpd.model';
import { PersonelDataService } from '../services/personel-data/personel-data.service';
import { DatePipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { UserIdRgpdService } from '../services/user-id-rgpd/user-id-rgpd.service';

@Component({
  selector: 'app-personal-data',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './personal-data.component.html',
  styleUrl: './personal-data.component.css'
})
export class PersonalDataComponent {

  personalData !: PersonalDataRgpdModel;
  isLoading: boolean = true;
  subscriptionData !: Subscription;
  subsrciptionIdUser !: Subscription;
  i: number = 0;
  constructor(private personelDataService: PersonelDataService,
    private userIdRgpdService: UserIdRgpdService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.userIdRgpdService.setUserId();
    this.subsrciptionIdUser = this.userIdRgpdService.getUserId().subscribe((data) => {
      if (data >= 0) {
        this.personelDataService.resetPersonalData();
        this.personelDataService.fetchUserById(data).subscribe(data => {
          this.subscriptionData = this.personelDataService.getPersonalData().subscribe((data => {
            this.personalData = data;
            this.i++;
          }));
          this.isLoading = false;
        })
      }
    });
  }

  onClick(): void {
    this.router.navigate(['refractor-interface/modify-data'], { relativeTo: this.route })
  }
}
