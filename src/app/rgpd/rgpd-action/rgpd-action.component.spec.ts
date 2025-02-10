import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RgpdActionComponent } from './rgpd-action.component';

describe('RgpdActionComponent', () => {
  let component: RgpdActionComponent;
  let fixture: ComponentFixture<RgpdActionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RgpdActionComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(RgpdActionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
