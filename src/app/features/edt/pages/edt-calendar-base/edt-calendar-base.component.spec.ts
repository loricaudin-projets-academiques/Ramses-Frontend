import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EdtCalendarBaseComponent } from './edt-calendar-base.component';

describe('EdtCalendarBaseComponent', () => {
  let component: EdtCalendarBaseComponent;
  let fixture: ComponentFixture<EdtCalendarBaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EdtCalendarBaseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EdtCalendarBaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
