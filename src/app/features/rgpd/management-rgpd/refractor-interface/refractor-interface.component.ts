import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { RgpdButtonComponent } from '../../rgpd-button/rgpd-button.component';
import { AbstractManagementRgpd } from '../abstract-management-rgpd';
import { Router, ActivatedRoute } from '@angular/router';
import { RgpdRetractionService } from '../../services/rgpd-retraction/rgpd-retraction.service';
import { RetractionParameterModel } from '../../models/retraction-paramater.model';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-refractor-interface',
  standalone: true,
  imports: [NgClass, RgpdButtonComponent, RouterOutlet],
  templateUrl: './refractor-interface.component.html',
  styleUrls: ['./refractor-interface.component.css', '../../styles/manage-rgpd.css']
})
export class RefractorInterfaceComponent extends AbstractManagementRgpd {

  retractionParameters: RetractionParameterModel[] = [];

  constructor(
    override router: Router,
    override route: ActivatedRoute,
    private rgpdRetractionService: RgpdRetractionService
  ) {
    super(router, route);
    this.retractionParameters = this.rgpdRetractionService.getAllRetractionParameter();
  }

  ngOnInit(): void {
    const paramater = this.rgpdRetractionService.getLastParametersClicked();
    if (paramater != undefined) {
      this.router.navigate([paramater.route], { relativeTo: this.route })
    }
  }


  onClickParameter(route: string): void {
    if (route === 'consent') {
      this.router.navigateByUrl('rgpd/manage-consent');
    } else {
      this.rgpdRetractionService.toggleParameters(route);
      this.router.navigate([route], { relativeTo: this.route })
    }
  }
}
