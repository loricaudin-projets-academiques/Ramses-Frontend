import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserSupportRgpdComponent } from './user-support-rgpd.component';

describe('UserSupportRgpdComponent', () => {
  let component: UserSupportRgpdComponent;
  let fixture: ComponentFixture<UserSupportRgpdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserSupportRgpdComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserSupportRgpdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
