import { TestBed } from '@angular/core/testing';

import { RgpdLogService } from './rgpd-log.service';

describe('RgpdLogService', () => {
  let service: RgpdLogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RgpdLogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
