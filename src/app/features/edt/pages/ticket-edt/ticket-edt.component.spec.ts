import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketEdtComponent } from './ticket-edt.component';

describe('TicketEdtComponent', () => {
  let component: TicketEdtComponent;
  let fixture: ComponentFixture<TicketEdtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketEdtComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketEdtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
