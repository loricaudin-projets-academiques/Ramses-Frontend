import { TestBed } from '@angular/core/testing';

import { MessageRgpdService } from './message-rgpd.service';

describe('MessageRgpdService', () => {
  let service: MessageRgpdService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MessageRgpdService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
