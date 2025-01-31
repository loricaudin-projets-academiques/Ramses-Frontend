import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PersonelDataService } from '../../services/personel-data/personel-data.service';
import { PersonalDataRgpdModel } from '../../models/personel-data-rgpd.model';
import { PopupRgpdService } from '../../services/popup-rgpd/popup-rgpd.service';
import { RgpdLogService } from '../../services/rgpd-log/rgpd-log.service';

@Component({
  selector: 'app-modify-data-interface',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './modify-data-interface.component.html',
  styleUrl: './modify-data-interface.component.css'
})
export class ModifyDataInterfaceComponent {

  formGroup!: FormGroup;
  personalData: PersonalDataRgpdModel | undefined = undefined;  


  constructor(private fb: FormBuilder,
    private personelDataService: PersonelDataService,
    private popupRgpdService: PopupRgpdService,
    private rgpdLogService: RgpdLogService
  ) { }

  ngOnInit(): void {
    this.loadInput()
    this.personelDataService.fetchUserById().subscribe(data => {
      this.personalData = data;
      this.loadInput();
    });
  }

  loadInput(): void {
    this.formGroup = this.fb.group({
      firstNameValue: [this.personalData?.firstName],
      lastNameValue: [this.personalData?.lastName || ''],
      emailValue: [this.personalData?.email || ''],
      dateValue: [this.personalData?.dateBorn ? this.formatDateToYYYYMMDD(this.personalData.dateBorn) : '']
    });
    this.formGroup.get('firstNameValue')?.valueChanges.subscribe(value => {
      if (this.personalData != undefined) {
        this.personelDataService.changeFirstName(value)
      }
    });
    this.formGroup.get('lastNameValue')?.valueChanges.subscribe(value => {
      if (this.personalData != undefined) {
        this.personelDataService.changeLastName(value);
      }
    });
    this.formGroup.get('emailValue')?.valueChanges.subscribe(value => {
      if (this.personalData != undefined) {
        this.personelDataService.changeEmail(value);
      }
    });
    this.formGroup.get('dateValue')?.valueChanges.subscribe(value => {
      if (this.personalData != undefined) {
        this.personelDataService.changeDateBorn(value);
      }
    });
  }

  formatDateToYYYYMMDD(date: string | Date): string {
    const d = new Date(date);
    const year = d.getFullYear(); // Année
    const month = String(d.getMonth() + 1).padStart(2, '0'); // Mois
    const day = String(d.getDate()).padStart(2, '0'); // Jour
    return `${year}-${month}-${day}`;
  }

  onSubmit() {
    this.personelDataService.fetchUpdateDataPerso().subscribe((data) => {
      this.popupRgpdService.openPopupMessage(data.message);
      this.rgpdLogService.resetRgpdLogList();
      this.personelDataService.resetPersonalData();
      this.personelDataService.fetchUserById().subscribe(data => { })
    });
  }
}
