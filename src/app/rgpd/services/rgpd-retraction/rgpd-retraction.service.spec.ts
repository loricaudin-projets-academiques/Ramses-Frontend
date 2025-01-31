import { TestBed } from '@angular/core/testing';

import { RgpdRetractionService } from './rgpd-retraction.service';

describe('RgpdRetractionService', () => {
  let service: RgpdRetractionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RgpdRetractionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
