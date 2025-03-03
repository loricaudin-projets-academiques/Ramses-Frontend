import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupConsentComponent } from './popup-consent.component';

describe('PopupConsentComponent', () => {
  let component: PopupConsentComponent;
  let fixture: ComponentFixture<PopupConsentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopupConsentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopupConsentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
