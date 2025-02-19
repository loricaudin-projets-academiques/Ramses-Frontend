import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyDataInterfaceComponent } from './modify-data-interface.component';

describe('ModifyDataInterfaceComponent', () => {
  let component: ModifyDataInterfaceComponent;
  let fixture: ComponentFixture<ModifyDataInterfaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModifyDataInterfaceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifyDataInterfaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
