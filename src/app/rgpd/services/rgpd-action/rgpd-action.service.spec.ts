import { TestBed } from '@angular/core/testing';
import { RgpdActionService } from './rgpd-action.service';

describe('ActionRpdgService', () => {
  let service: RgpdActionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RgpdActionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
