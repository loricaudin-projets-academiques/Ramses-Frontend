import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupRgpdLawComponent } from './popup-rgpd-law.component';

describe('PopupRgpdComponent', () => {
  let component: PopupRgpdLawComponent;
  let fixture: ComponentFixture<PopupRgpdLawComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopupRgpdLawComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(PopupRgpdLawComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
