import { TestBed } from '@angular/core/testing';

import { SecondRoleAdminService } from './second-role-admin.service';

describe('SecondRoleAdminService', () => {
  let service: SecondRoleAdminService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SecondRoleAdminService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
