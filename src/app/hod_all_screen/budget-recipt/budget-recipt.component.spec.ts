import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BudgetReciptComponent } from './budget-recipt.component';

describe('BudgetReciptComponent', () => {
  let component: BudgetReciptComponent;
  let fixture: ComponentFixture<BudgetReciptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BudgetReciptComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BudgetReciptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
