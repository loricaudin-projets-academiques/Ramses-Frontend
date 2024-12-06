import { TestBed } from '@angular/core/testing';

import { RenduNotesService } from './rendu-notes.service';

describe('RenduNotesService', () => {
  let service: RenduNotesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RenduNotesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
