import { Router } from '@angular/router';
import { Component } from '@angular/core';

@Component({
  selector: 'app-goi-budget',
  templateUrl: './goi-budget.component.html',
  styleUrl: './goi-budget.component.css'
})
export class GoiBudgetComponent {


ngOnInit() {
  window.addEventListener('scroll', () => {
    this.showScrollTop = window.scrollY > 150; // show after 150px scroll
  });
}

  constructor(private route: Router) { }

  budgetList = [
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "102:Food Grain Crops",
      subHead: "11:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "na"
    },
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "102:Food Grain Crops",
      subHead: "11:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "na"
    },
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "102:Food Grain Crops",
      subHead: "11:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "Saved"
    },
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "102:Food Grain Crops",
      subHead: "11:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "na"
    },
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "789:Special Component Plan for Scheduled Castes",
      subHead: "54:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "NA"
    },
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "789:Special Component Plan for Scheduled Castes",
      subHead: "54:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "NA"
    },
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "789:Special Component Plan for Scheduled Castes",
      subHead: "54:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "NA"
    },
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "789:Special Component Plan for Scheduled Castes",
      subHead: "54:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "NA"
    },
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "789:Special Component Plan for Scheduled Castes",
      subHead: "54:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "NA"
    },
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "789:Special Component Plan for Scheduled Castes",
      subHead: "54:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "NA"
    },
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "789:Special Component Plan for Scheduled Castes",
      subHead: "54:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "NA"
    },
    {
      demandCode: "01:Agriculture",
      majorHead: "2401:Crop Husbandry",
      subMajorHead: "00:",
      minorHead: "789:Special Component Plan for Scheduled Castes",
      subHead: "54:Krishionnati Yojana Scheme",
      fiscalYear: "2026–2027",
      stateCss: "State",
      status: "NA"
    },
  ];

  openCreateModal(row: any) {
    console.log("Open modal clicked for:", row);
    // Open your modal here
  }


  gotobgtpre() {
    this.route.navigateByUrl('goiBdgtPre')
  }

showScrollTop = false;

scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

}
