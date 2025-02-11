import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelOperationInterfaceComponent } from './cancel-operation-interface.component';

describe('CancelOperationInterfaceComponent', () => {
  let component: CancelOperationInterfaceComponent;
  let fixture: ComponentFixture<CancelOperationInterfaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancelOperationInterfaceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CancelOperationInterfaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
