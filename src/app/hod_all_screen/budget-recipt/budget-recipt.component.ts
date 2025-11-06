import { Component } from '@angular/core';

@Component({
  selector: 'app-budget-recipt',
  templateUrl: './budget-recipt.component.html',
  styleUrl: './budget-recipt.component.css'
})
export class BudgetReciptComponent {

searchText: string = "";
tableRows = [
  { sr: 1, major: '0006', subMajor: '00', minor: '101', receiving: '0000', subHead: '02', detail: '11', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 2, major: '0006', subMajor: '00', minor: '106', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 3, major: '0006', subMajor: '00', minor: '110', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 3, major: '0006', subMajor: '00', minor: '110', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 3, major: '0006', subMajor: '00', minor: '110', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 3, major: '0006', subMajor: '00', minor: '110', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 3, major: '0006', subMajor: '00', minor: '110', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 3, major: '0006', subMajor: '00', minor: '110', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 3, major: '0006', subMajor: '00', minor: '110', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 3, major: '0006', subMajor: '00', minor: '110', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 3, major: '0006', subMajor: '00', minor: '110', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 3, major: '0006', subMajor: '00', minor: '110', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
  { sr: 3, major: '0006', subMajor: '00', minor: '110', receiving: '0000', subHead: '99', detail: '99', acc: 0, be1: '', re: 0, be2: 0, remarks: '' },
];

onValueChange(row: any, field: string, event: any) {
  row[field] = event.target.value;
}

filteredData = [...this.tableRows];

currentPage = 1;
itemsPerPage = 5;
totalPages = 1;
paginatedData: any[] = [];
sortColumn: string = '';
sortDirection: 'asc' | 'desc' = 'asc';
showScrollTop = false;
showTable: boolean = false;


ngOnInit() {
  this.updatePagination();
  window.addEventListener('scroll', () => {
    this.showScrollTop = window.scrollY > 150; // show after 150px scroll
  });
}

scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

updatePagination() {
  this.totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);
  const start = (this.currentPage - 1) * this.itemsPerPage;
  const end = start + this.itemsPerPage;
  this.paginatedData = this.filteredData.slice(start, end);
}

get totalPagesArray() {
  return Array(this.totalPages).fill(0).map((x, i) => i + 1);
}

changePage(page: number) {
  if (page >= 1 && page <= this.totalPages) {
    this.currentPage = page;
    this.updatePagination();
  }
}

onSearch() {
  this.showTable = true;
}

exportToPDF(){

}
exportToExcel(){

}
}
