import { Component } from '@angular/core';

@Component({
  selector: 'app-offer-list',
  standalone: true,
  templateUrl: './offer-list.component.html',
  styleUrls: ['./offer-list.component.css']
})
export class OfferListComponent {
  // This property holds the list of job offers.
  offers = [
    {
      id: 1,
      title: 'Développeur Python',
      description: '5 ans d\'expérience',
      company: 'Areva',
      location: 'Paris',
      contractType: 'APPRENTICESHIP',
      startDate: '2025-02-19 13:28:55',
      duration: 5,
      status: 'OPEN'
    }
    // Add additional offers here as needed.
  ];
}
