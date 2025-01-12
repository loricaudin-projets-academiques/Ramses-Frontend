import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RgpdLogComponent } from './rgpd-log.component';

describe('RgpdLogComponent', () => {
  let component: RgpdLogComponent;
  let fixture: ComponentFixture<RgpdLogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RgpdLogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RgpdLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
