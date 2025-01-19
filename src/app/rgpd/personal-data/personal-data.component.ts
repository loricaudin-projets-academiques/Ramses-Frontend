import { Component } from '@angular/core';
import { PersonalDataRgpdModel } from '../models/personel-data-rgpd.model';
import { PersonelDataService } from '../services/personel-data/personel-data.service';
import { DatePipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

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
  subscription !: Subscription;
  constructor(private personelDataService: PersonelDataService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.personelDataService.fetchUserById().subscribe(data => {
      this.subscription = this.personelDataService.getPersonalData().subscribe((data => {
        this.personalData = data;
      }));
      this.isLoading = false;
    })
  }

  onClick(): void {
    this.router.navigate(['refractor-interface/modify-data'], { relativeTo: this.route })
  }
}
