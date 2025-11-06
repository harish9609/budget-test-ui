import { Component } from '@angular/core';

@Component({
  selector: 'app-new-supplementary-proposal',
  templateUrl: './new-supplementary-proposal.component.html',
  styleUrl: './new-supplementary-proposal.component.css'
})
export class NewSupplementaryProposalComponent {



ngOnInit() {
  window.addEventListener('scroll', () => {
    this.showScrollTop = window.scrollY > 150; // show after 150px scroll
  });
}
  tableRows = [
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  {test:'test', test2:'test',  sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },


];


onValueChange(row: any, field: string, event: any) {
  row[field] = event.target.value;
}

showScrollTop = false;

scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
}
