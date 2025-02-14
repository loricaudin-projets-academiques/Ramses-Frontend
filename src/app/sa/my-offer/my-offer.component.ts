import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { OffreService } from '@sa/services/offre.service';
import { CardOfferComponent } from '@sa/card-offer/card-offer.component';

@Component({
  selector: 'app-my-offer',
  standalone: true,
  imports: [CardOfferComponent],
  templateUrl: './my-offer.component.html',
  styleUrl: './my-offer.component.css'
})
export class MyOfferComponent {
  constructor(private router: Router, private http: HttpClient, private offreService: OffreService) {}

  myOffers?: any[];

  ngOnInit() {
    this.offreService.getOffresByStudent().subscribe((offers: any[]) => {
      this.myOffers = offers;
    });
  }

  showOfferDetails(offer: any) {
    this.router.navigate(['/offer', offer.id]);
  }
}
