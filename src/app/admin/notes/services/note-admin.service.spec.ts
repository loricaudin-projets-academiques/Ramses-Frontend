import { TestBed } from '@angular/core/testing';

import { NoteAdminService } from './note-admin.service';

describe('NoteAdminService', () => {
  let service: NoteAdminService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NoteAdminService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
