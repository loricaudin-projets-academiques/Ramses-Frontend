import { TestBed } from '@angular/core/testing';

import { UserIdRgpdService } from './user-id-rgpd.service';

describe('UserIdRgpdService', () => {
  let service: UserIdRgpdService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserIdRgpdService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
