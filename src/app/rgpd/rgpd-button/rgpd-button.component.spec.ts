import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RgpdButtonComponent } from './rgpd-button.component';

describe('RgpdButtonComponent', () => {
  let component: RgpdButtonComponent;
  let fixture: ComponentFixture<RgpdButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RgpdButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RgpdButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
