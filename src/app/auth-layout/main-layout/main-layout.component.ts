import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {

  sidebarOpen = false;

  showNavbar = true;
  constructor(private router: Router) {}


 ngOnInit(): void {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const currentUrl = event.url;

        // Auth/Login pages par navbar hide
        this.showNavbar = !(currentUrl.includes('login') || currentUrl.includes('auth'));
      }
    });
  }




  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }



}
