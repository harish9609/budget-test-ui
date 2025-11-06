import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StateNodalAgencyComponent } from './state-nodal-agency.component';

describe('StateNodalAgencyComponent', () => {
  let component: StateNodalAgencyComponent;
  let fixture: ComponentFixture<StateNodalAgencyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StateNodalAgencyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StateNodalAgencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
