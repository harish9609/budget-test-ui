import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevenueCapitalBudgetPreparationComponent } from './revenue-capital-budget-preparation.component';

describe('RevenueCapitalBudgetPreparationComponent', () => {
  let component: RevenueCapitalBudgetPreparationComponent;
  let fixture: ComponentFixture<RevenueCapitalBudgetPreparationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RevenueCapitalBudgetPreparationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevenueCapitalBudgetPreparationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
