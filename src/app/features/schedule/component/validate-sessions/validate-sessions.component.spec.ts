import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidateSessionsComponent } from './validate-sessions.component';

describe('ValidateSessionsComponent', () => {
  let component: ValidateSessionsComponent;
  let fixture: ComponentFixture<ValidateSessionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidateSessionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidateSessionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
