import { TestBed } from '@angular/core/testing';

import { DynamicScheduleService } from './dynamic-schedule.service';

describe('DynamicScheduleService', () => {
  let service: DynamicScheduleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DynamicScheduleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
