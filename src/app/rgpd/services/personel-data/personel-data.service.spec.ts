import { TestBed } from '@angular/core/testing';

import { PersonelDataService } from './personel-data.service';

describe('PersonelDataService', () => {
  let service: PersonelDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PersonelDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
