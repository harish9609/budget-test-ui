import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewSupplementaryProposalComponent } from './new-supplementary-proposal.component';

describe('NewSupplementaryProposalComponent', () => {
  let component: NewSupplementaryProposalComponent;
  let fixture: ComponentFixture<NewSupplementaryProposalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewSupplementaryProposalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewSupplementaryProposalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
