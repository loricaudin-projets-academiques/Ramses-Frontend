import { Component } from '@angular/core';
import { PersonalDataRgpdModel } from '../models/personel-data-rgpd.model';
import { PersonelDataService } from '../services/personel-data/personel-data.service';
import { DatePipe } from '@angular/common';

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
  constructor(private personelDataService: PersonelDataService) { }

  ngOnInit(): void {
    this.personelDataService.fetchUserById().subscribe(data => {
      this.personalData = data;
      this.isLoading = false;
    })
  }
}
