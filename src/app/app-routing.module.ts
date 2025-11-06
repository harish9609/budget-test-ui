import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UiComponent } from './layout/ui/ui.component';
import { FallBackComponent } from './fall-back/fall-back.component';
import { Ui2Component } from './layout/ui-2/ui-2.component';
import { DashboardComponent } from './layout/dashboard/dashboard.component';
import { MainLayoutComponent } from './auth-layout/main-layout/main-layout.component';
import { AuthLayoutComponent } from './auth-layout/auth-layout/auth-layout.component';
import { StateNodalAgencyComponent } from './hod_all_screen/state-nodal-agency/state-nodal-agency.component';
import { BudgetReciptComponent } from './hod_all_screen/budget-recipt/budget-recipt.component';
import { RevenueCapitalBudgetPreparationComponent } from './hod_all_screen/revenue-capital-budget-preparation/revenue-capital-budget-preparation.component';
import { GoiBudgetComponent } from './hod_all_screen/goi-budget/goi-budget.component';
import { GoiBudgetPreComponent } from './hod_all_screen/goi-budget-pre/goi-budget-pre.component';
import { NewSupplementaryProposalComponent } from './hod_all_screen/new-supplementary-proposal/new-supplementary-proposal.component';

const routes: Routes = [
  {
    path: '', component: MainLayoutComponent,
    children: [{ path: '', component: Ui2Component },
    // { path: 'ui2', component: Ui2Component },
    { path: 'dashboard', component: DashboardComponent },

    { path: 'stateNdlAgncy', component: StateNodalAgencyComponent },
    { path: 'receiptBgt', component: BudgetReciptComponent },
    { path: 'revnueCpitlbgt', component: RevenueCapitalBudgetPreparationComponent },
    { path: 'goiBdgt', component: GoiBudgetComponent },
    { path: 'goiBdgtPre', component: GoiBudgetPreComponent },
    { path: 'newSpplemtryPrpsl', component: NewSupplementaryProposalComponent }

    ]
  },

];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
