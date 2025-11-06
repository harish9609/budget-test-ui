import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { ThemeServiceService } from '../../theme-service.service';
declare var bootstrap: any;
@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {

  @Output() toggleSidebar = new EventEmitter<void>();
   @ViewChild('themeModal') themeModal!: ElementRef;
  themes: any;
  themeKeys: string[] = [];
  private modalInstance: any;
    currentTheme: string = 'blue';


     constructor(private themeService:ThemeServiceService) {
    this.themes = this.themeService.getAllThemes();
    this.themeKeys = Object.keys(this.themes);
  }
    toggle() {
    this.toggleSidebar.emit();
  }



  openThemeModal() {
    this.modalInstance = new bootstrap.Modal(this.themeModal.nativeElement);
    this.modalInstance.show();
  }



 changeTheme(themeName: string) {
    this.themeService.setTheme(themeName);
    if (this.modalInstance) {
      this.modalInstance.hide();
    }
  }

  getGradient(themeName: string): string {
    const colors = this.themes[themeName];
    return `linear-gradient(135deg, ${colors[0]} 0%, ${colors[1]} 100%)`;
  }
  isSettingsOpen = false;


  openSettings() {
    this.isSettingsOpen = true;
    // optional: focus first element
  }
  closeSettings() {
    this.isSettingsOpen = false;
  }

}
