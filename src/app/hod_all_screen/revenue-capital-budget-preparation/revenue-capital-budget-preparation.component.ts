import { Component } from '@angular/core';
declare var bootstrap: any;

@Component({
  selector: 'app-revenue-capital-budget-preparation',
  templateUrl: './revenue-capital-budget-preparation.component.html',
  styleUrl: './revenue-capital-budget-preparation.component.css'
})
export class RevenueCapitalBudgetPreparationComponent {
showScrollTop = false;

currentPage = 1;
itemsPerPage = 5;
totalPages = 1;
paginatedData: any[] = [];
sortColumn: string = '';
sortDirection: 'asc' | 'desc' = 'asc';
showTable: boolean = false;

ngOnInit() {
  window.addEventListener('scroll', () => {
    this.showScrollTop = window.scrollY > 150; // show after 150px scroll
  });
}

scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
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
filteredData = [...this.tableRows];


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

  selectedRow: any;
 openDetailModal(row: any) {
    this.selectedRow = row;

    const modal = new bootstrap.Modal(document.getElementById('detailModal'));
    modal.show();
    this.showbtn=true;
  }

showbtn: boolean = false;
}
