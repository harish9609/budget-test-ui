import { Component } from '@angular/core';

@Component({
  selector: 'app-goi-budget-pre',
  templateUrl: './goi-budget-pre.component.html',
  styleUrl: './goi-budget-pre.component.css'
})
export class GoiBudgetPreComponent {
showScrollTop = false;

ngOnInit() {
  window.addEventListener('scroll', () => {
    this.showScrollTop = window.scrollY > 150; // show after 150px scroll
  });
}

tableRows = [
  {soe: '02: Wages', sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {soe: '02: Wages', sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {soe: '02: Wages', sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {soe: '02: Wages', sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {soe: '02: Wages', sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {soe: '02: Wages', sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {soe: '02: Wages', sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {soe: '02: Wages', sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {soe: '02: Wages', sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {soe: '02: Wages', sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {soe: '02: Wages', sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },

];
onValueChange(row: any, field: string, event: any) {
  row[field] = event.target.value;
}

scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
}
