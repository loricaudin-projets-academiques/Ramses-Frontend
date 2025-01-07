import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RgpdLogsComponent } from './rgpd-logs.component';

describe('RgpdLogsComponent', () => {
  let component: RgpdLogsComponent;
  let fixture: ComponentFixture<RgpdLogsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RgpdLogsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RgpdLogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
