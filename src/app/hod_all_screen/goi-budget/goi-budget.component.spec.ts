import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoiBudgetComponent } from './goi-budget.component';

describe('GoiBudgetComponent', () => {
  let component: GoiBudgetComponent;
  let fixture: ComponentFixture<GoiBudgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GoiBudgetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GoiBudgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
