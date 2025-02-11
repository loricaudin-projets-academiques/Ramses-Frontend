import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteDataInterfaceComponent } from './delete-data-interface.component';

describe('DeleteDataInterfaceComponent', () => {
  let component: DeleteDataInterfaceComponent;
  let fixture: ComponentFixture<DeleteDataInterfaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteDataInterfaceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteDataInterfaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
