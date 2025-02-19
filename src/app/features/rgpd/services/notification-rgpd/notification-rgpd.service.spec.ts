import { TestBed } from '@angular/core/testing';

import { NotificationRgpdService } from './notification-rgpd.service';

describe('NotificationRgpdService', () => {
  let service: NotificationRgpdService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotificationRgpdService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
