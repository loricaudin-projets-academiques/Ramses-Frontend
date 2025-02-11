import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NbNotificationComponent } from './nb-notification.component';

describe('NbNotificationComponent', () => {
  let component: NbNotificationComponent;
  let fixture: ComponentFixture<NbNotificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NbNotificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NbNotificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
