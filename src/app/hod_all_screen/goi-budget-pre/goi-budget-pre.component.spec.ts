import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoiBudgetPreComponent } from './goi-budget-pre.component';

describe('GoiBudgetPreComponent', () => {
  let component: GoiBudgetPreComponent;
  let fixture: ComponentFixture<GoiBudgetPreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GoiBudgetPreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GoiBudgetPreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
