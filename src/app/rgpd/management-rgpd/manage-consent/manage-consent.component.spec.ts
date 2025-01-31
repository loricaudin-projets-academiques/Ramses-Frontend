import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageConsentComponent } from './manage-consent.component';

describe('ManageConsentComponent', () => {
  let component: ManageConsentComponent;
  let fixture: ComponentFixture<ManageConsentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageConsentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageConsentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
