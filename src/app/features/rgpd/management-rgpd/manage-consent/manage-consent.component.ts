import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { RgpdButtonComponent } from '../../rgpd-button/rgpd-button.component';
import { AbstractManagementRgpd } from '../abstract-management-rgpd';
import { ConsentService } from '../../services/consent/consent.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ConsentModel } from '../../models/consent.model';
import { PopupRgpdService } from '../../services/popup-rgpd/popup-rgpd.service';
import { UserIdRgpdService } from '../../services/user-id-rgpd/user-id-rgpd.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-manage-consent',
  standalone: true,
  imports: [NgClass, RgpdButtonComponent],
  templateUrl: './manage-consent.component.html',
  styleUrls: ['./manage-consent.component.css', '../../styles/manage-rgpd.css']
})
export class ManageConsentComponent extends AbstractManagementRgpd {

  consentList: ConsentModel[] = []
  userId !: number;
  subsription !: Subscription;

  private isColorToggled: boolean = false;
  constructor(
    override router: Router,
    override route: ActivatedRoute,
    private consentService: ConsentService,
    private popupRgpdService: PopupRgpdService,
    private userIdRgpdService: UserIdRgpdService
  ) {
    super(router, route);
  }

  ngOnInit(): void {
    this.userIdRgpdService.setUserId();
    this.subsription = this.userIdRgpdService.getUserId().subscribe((data) => {
      this.userId = data;
      if (data >= 0) {
        this.consentService.fetchAllConsentByUser(data).subscribe((data) => {
          this.isLoading = false;
          this.consentList = data;
        })
      }
    });
  }

  findIdConsentRadioButton(id: number): number {
    return id * 1000;
  }

  findIdNoConsentRadioButton(id: number): number {
    return id * 1001;
  }

  consentAccepted(id: number): void {
    this.consentService.consentAccepted(id);
  }

  consentRefused(id: number): void {
    this.consentService.consentRefused(id);
  }

  toggleColor() {
    this.isColorToggled = !this.isColorToggled;
  }

  onClickSave(): void {
    this.consentService.fetchUpdateConsentChanged(this.userId).subscribe((data: any) => {
      this.popupRgpdService.openPopupMessage(data.message);
    })
  }

  onClickReset(): void {
    if (this.consentService.getChangedConsent().length > 0) {
      this.consentService.resetConsentList();
      this.consentService.fetchAllConsentByUser(this.userId).subscribe((data) => {
        this.consentList = data;
      })
    } else {
      this.popupRgpdService.openPopupMessage("Aucun connsentement n'a été modifié");
    }
  }

  openPopConsent(id: number): void {
    if (id === 1) {
      this.popupRgpdService.openPopLawRgpd();
    } else if (id === 2) {
      this.popupRgpdService.openPopupWarningRgpd();
    }
    else {
      this.popupRgpdService.openPopupConsent(id - 2);
    }
  }

}
