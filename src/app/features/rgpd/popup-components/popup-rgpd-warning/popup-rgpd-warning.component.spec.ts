import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupRgpdWarningComponent } from './popup-rgpd-warning.component';

describe('PopupRgpdWarningComponent', () => {
  let component: PopupRgpdWarningComponent;
  let fixture: ComponentFixture<PopupRgpdWarningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopupRgpdWarningComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopupRgpdWarningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
