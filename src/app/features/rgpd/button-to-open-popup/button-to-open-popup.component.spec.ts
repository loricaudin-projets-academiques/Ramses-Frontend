import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonToOpenPopupComponent } from './button-to-open-popup.component';

describe('ButtonTopOpenPopupComponent', () => {
  let component: ButtonToOpenPopupComponent;
  let fixture: ComponentFixture<ButtonToOpenPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonToOpenPopupComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ButtonToOpenPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
