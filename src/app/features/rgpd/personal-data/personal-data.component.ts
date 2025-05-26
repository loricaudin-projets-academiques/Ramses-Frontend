import { Component } from '@angular/core';
import { PersonalDataRgpdModel } from '../models/personel-data-rgpd.model';
import { PersonelDataService } from '../services/personel-data/personel-data.service';
import { DatePipe } from '@angular/common';
import { Subscription, takeUntil, filter, switchMap, Subject } from 'rxjs';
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
  isLoading = true;
  subscriptionData !: Subscription;
  subsrciptionIdUser !: Subscription;
  i = 0;
  constructor(private personelDataService: PersonelDataService,
    private userIdRgpdService: UserIdRgpdService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  private destroy$ = new Subject<void>();


  ngOnInit(): void {
    this.userIdRgpdService.setUserId();
    this.userIdRgpdService.getUserId().pipe(
      filter(id => !!id), // ignore empty string
      switchMap(id => {
        this.personelDataService.resetPersonalData();
        return this.personelDataService.fetchUserById(id);
      }),
      switchMap(() => this.personelDataService.getPersonalData()),
      takeUntil(this.destroy$)
    ).subscribe(data => {
      this.personalData = data;
      this.isLoading = false;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onClick(): void {
    this.router.navigate(['refractor-interface/modify-data'], { relativeTo: this.route })
  }
}
