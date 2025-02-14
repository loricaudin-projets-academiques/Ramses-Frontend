import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AskVerifConsentComponent } from './ask-verif-consent.component';

describe('AskVerifConsentComponent', () => {
  let component: AskVerifConsentComponent;
  let fixture: ComponentFixture<AskVerifConsentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AskVerifConsentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AskVerifConsentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
