import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SendedMessageComponent } from './sended-message.component';

describe('SendedMessageComponent', () => {
  let component: SendedMessageComponent;
  let fixture: ComponentFixture<SendedMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SendedMessageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SendedMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
