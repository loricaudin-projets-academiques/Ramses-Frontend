import { TestBed } from '@angular/core/testing';

import { PopupRgpdService } from './popup-rgpd.service';

describe('PopupRgpdService', () => {
  let service: PopupRgpdService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PopupRgpdService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
