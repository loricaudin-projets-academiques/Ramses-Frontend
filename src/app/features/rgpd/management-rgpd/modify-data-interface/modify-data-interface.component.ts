import { Component, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PersonelDataService } from '../../services/personel-data/personel-data.service';
import { PersonalDataRgpdModel } from '../../models/personel-data-rgpd.model';
import { PopupRgpdService } from '../../services/popup-rgpd/popup-rgpd.service';
import { RgpdLogService } from '../../services/rgpd-log/rgpd-log.service';
import { Subscription } from 'rxjs';
import { UserIdRgpdService } from '../../services/user-id-rgpd/user-id-rgpd.service';
import { AskVerifConsentComponent } from '../../ask-verif-consent/ask-verif-consent.component';
import { ConsentService } from '../../services/consent/consent.service';
import { ConsentModel } from '../../models/consent.model';

@Component({
  selector: 'app-modify-data-interface',
  standalone: true,
  imports: [ReactiveFormsModule, AskVerifConsentComponent],
  templateUrl: './modify-data-interface.component.html',
  styleUrl: './modify-data-interface.component.css'
})
export class ModifyDataInterfaceComponent {

  formGroup!: FormGroup;
  personalData: PersonalDataRgpdModel | undefined = undefined;
  subscription !: Subscription;
  userId !: number;


  typeOfPopUp: boolean = true;
  message: String = "";
  buttonNameFirst: String = "";
  buttonNameSecond: String = "";

  messageWarning: String = "Etes-vous sûr de vouloir modifier vos données ?"
  nameFirstButtonWarning: String = "Oui";
  nameSecondButtonWarning: String = "Non";

  messageNotConsent: String = "Vous n'avez pas accepté certains termes du reglement";
  nameFirstButtonConsent: String = "Checker le règlement général";
  nameSecondButtonConsent: String = "Checker les avertissements";

  @ViewChild(AskVerifConsentComponent) verifConsent !: AskVerifConsentComponent;

  constructor(private fb: FormBuilder,
    private personelDataService: PersonelDataService,
    private popupRgpdService: PopupRgpdService,
    private rgpdLogService: RgpdLogService,
    private userIdRgpdService: UserIdRgpdService,
    private consentService: ConsentService
  ) { }

  ngOnInit(): void {
    this.loadInput();
    this.userIdRgpdService.setUserId();
    this.subscription = this.userIdRgpdService.getUserId().subscribe((data) => {
      this.userId = data;
      if (data >= 0) {
        this.personelDataService.fetchUserById(data).subscribe(data => {
          this.personalData = data;
          this.loadInput();
        });
      }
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
    this.consentService.getConsentGlobalWarning(this.userId).subscribe((data: ConsentModel) => {
      const op: boolean = data.value;
      this.consentService.getConsentGlobalRgpdRule(this.userId).subscribe((data2: ConsentModel) => {
        const op2: boolean = data2.value;

        if (op && op2) {
          this.typeOfPopUp = true;
          this.message = this.messageWarning;
          this.buttonNameFirst = this.nameFirstButtonWarning;
          this.buttonNameSecond = this.nameSecondButtonWarning;
        } else {
          this.typeOfPopUp = false;
          this.message = this.messageNotConsent;
          this.buttonNameFirst = this.nameFirstButtonConsent;
          this.buttonNameSecond = this.nameSecondButtonConsent;
        }
        this.verifConsent.displayPopUp();
      });
    });
  }

  onClickFirstButtonPopUp() {
    if (this.typeOfPopUp) {
      this.personelDataService.fetchUpdateDataPerso(this.userId).subscribe((data) => {
        this.popupRgpdService.openPopupMessage(data.message);
        this.rgpdLogService.resetRgpdLogList();
        this.personelDataService.resetPersonalData();
        this.personelDataService.fetchUserById(this.userId).subscribe(data => { })
      });
    } else {
      this.popupRgpdService.openPopupRgpdLaw();
    }
    this.verifConsent.notDisplayPopUp();
  }

  onClickSecondButtonPopUp() {
    if (!this.typeOfPopUp) {
      this.popupRgpdService.openPopupWarningRgpd();
    }
    this.verifConsent.notDisplayPopUp();
  }

}
