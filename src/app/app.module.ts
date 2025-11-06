import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UiComponent } from './layout/ui/ui.component';
import { FallBackComponent } from './fall-back/fall-back.component';
import { Ui2Component } from './layout/ui-2/ui-2.component';
import { DashboardComponent } from './layout/dashboard/dashboard.component';
import { SideNavBarComponent } from './layout/side-nav-bar/side-nav-bar.component';
import { NavBarComponent } from './layout/nav-bar/nav-bar.component';
import { AuthLayoutComponent } from './auth-layout/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './auth-layout/main-layout/main-layout.component';
import { StateNodalAgencyComponent } from './hod_all_screen/state-nodal-agency/state-nodal-agency.component';
import { FormsModule } from '@angular/forms';
import { BudgetReciptComponent } from './hod_all_screen/budget-recipt/budget-recipt.component';
import { RevenueCapitalBudgetPreparationComponent } from './hod_all_screen/revenue-capital-budget-preparation/revenue-capital-budget-preparation.component';
import { GoiBudgetComponent } from './hod_all_screen/goi-budget/goi-budget.component';
import { GoiBudgetPreComponent } from './hod_all_screen/goi-budget-pre/goi-budget-pre.component';
import { NewSupplementaryProposalComponent } from './hod_all_screen/new-supplementary-proposal/new-supplementary-proposal.component';
// import { AppLayoutComponent } from './auth-layout/layout/app-layout/app-layout.component';

@NgModule({
  declarations: [
    AppComponent,
    UiComponent,
    FallBackComponent,
    Ui2Component,
    DashboardComponent,
    SideNavBarComponent,
    NavBarComponent,
    AuthLayoutComponent,
    MainLayoutComponent,
    StateNodalAgencyComponent,
    BudgetReciptComponent,
    RevenueCapitalBudgetPreparationComponent,
    GoiBudgetComponent,
    GoiBudgetPreComponent,
    NewSupplementaryProposalComponent,
    // AppLayoutComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
