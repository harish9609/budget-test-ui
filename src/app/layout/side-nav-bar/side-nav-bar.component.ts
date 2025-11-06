import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-side-nav-bar',
  templateUrl: './side-nav-bar.component.html',
styleUrls: ['./side-nav-bar.component.css']
})
export class SideNavBarComponent {


  openMenu: string | null = null;

toggleSubmenu(menu: string) {
  this.openMenu = this.openMenu === menu ? null : menu;
}
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const clickedInside = (event.target as HTMLElement).closest('.sidebar');
    if (!clickedInside) {
      this.openMenu = null;  // Close menu
    }
  }
}
