import { TestBed } from '@angular/core/testing';
import { CurrentScheduleService } from './current-schedule.service';

describe('CurrentScheduleService', () => {
  let service: CurrentScheduleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrentScheduleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
