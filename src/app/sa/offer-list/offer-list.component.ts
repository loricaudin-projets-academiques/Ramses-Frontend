import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { OffreService } from '@sa/services/offre.service';

@Component({
  selector: 'app-offer-list',
  standalone: true,
  templateUrl: './offer-list.component.html',
  styleUrls: ['./offer-list.component.css']
})
export class OfferListComponent {
  constructor(private router: Router, private offreService: OffreService) {}
  Offers?: any[];

  ngOnInit() {
    this.offreService.getAllOffres().subscribe((offers: any[]) => {
      this.Offers = offers;
    });
  }

  showOfferDetails(offer: any) {
    this.router.navigate(['/offer', offer.id]);
  }
}
