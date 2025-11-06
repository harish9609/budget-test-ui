import { Component } from '@angular/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-state-nodal-agency',
  templateUrl: './state-nodal-agency.component.html',
  styleUrl: './state-nodal-agency.component.css'
})
export class StateNodalAgencyComponent {

searchText: string = "";
tableData: any[] = [
  { sno: 1, dept: 'D001', head: 'Primary Education', checked: false },
  { sno: 2, dept: 'D002', head: 'Medical Infrastructure', checked: false },
  { sno: 3, dept: 'D003', head: 'Road Construction', checked: false },
  { sno: 4, dept: 'D004', head: 'Farmer Welfare Schemes', checked: false },
  { sno: 5, dept: 'D005', head: 'Village Infrastructure', checked: false },
  { sno: 6, dept: 'D006', head: 'Clean Water Projects', checked: false },
  { sno: 7, dept: 'D007', head: 'Women Empowerment', checked: false },
  { sno: 8, dept: 'D008', head: 'Public Transport', checked: false }
];

filteredData = [...this.tableData];

currentPage = 1;
itemsPerPage = 5;
totalPages = 1;
paginatedData: any[] = [];
sortColumn: string = '';
sortDirection: 'asc' | 'desc' = 'asc';

ngOnInit() {
  this.updatePagination();
}

filterData() {
  const text = this.searchText.toLowerCase();
  this.filteredData = this.tableData.filter(item =>
    item.dept.toLowerCase().includes(text) ||
    item.head.toLowerCase().includes(text) ||
    item.sno.toString().includes(text)
  );
  this.currentPage = 1;
  this.updatePagination();
}

sortData(column: string) {
  if (this.sortColumn === column) {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
  } else {
    this.sortColumn = column;
    this.sortDirection = 'asc';
  }

  this.filteredData.sort((a, b) => {
    return this.sortDirection === 'asc'
      ? (a[column] > b[column] ? 1 : -1)
      : (a[column] < b[column] ? 1 : -1);
  });

  this.updatePagination();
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

  onCheckboxChange(item: any, event: any) {
    const isChecked = event.target.checked;

    const title = isChecked
      ? "SNA Enabled Successfully "
      : "SNA Disabled Successfully ";

    const text = isChecked
      ? `${item.dept} has been enabled.`
      : `${item.dept} has been disabled.`;

    Swal.fire({
      title: title,
      text: text,
      icon: isChecked ? "success" : "warning",
      timer: 2000,
      showConfirmButton: false
    });

    item.checked = isChecked;
  }

exportToPDF(){

}
exportToExcel(){

}
}
