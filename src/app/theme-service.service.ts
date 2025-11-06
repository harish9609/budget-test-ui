import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeServiceService {
 private themes = {
    blue: ['#0d47a1', '#1565c0'],
    green: ['#1b5e20', '#2e7d32'],
    red: ['#22b7b4ff', '#224443ff'],
    purple: ['#8578ec', '#8578ec'],
    orange: ['#e65100', '#f57c00'],
    teal: ['#01579b', '#0277bd'],
    darkTeal: ['#004d40', '#00695c'],
    darkGray: ['#263238', '#37474f'],
    darkGray1: ['rgb(32,201,151)','rgb(32,201,151)' ],
    darkGray2: ['rgba(213, 194, 48, 1)','rgba(213, 194, 48, 1)' ],
  };

  constructor() {
    this.loadTheme();
  }

  setTheme(themeName: string) {
    const colors = this.themes[themeName as keyof typeof this.themes];
    if (colors) {
      document.documentElement.style.setProperty('--theme-primary', colors[0]);
      document.documentElement.style.setProperty('--theme-secondary', colors[1]);
      localStorage.setItem('selectedTheme', themeName);
    }
  }

  loadTheme() {
    const saved = localStorage.getItem('selectedTheme') || 'blue';
    this.setTheme(saved);
  }

  getAllThemes() {
    return this.themes;
  }
  isDarkMode(): boolean {
    return localStorage.getItem('darkMode') === 'true';
  }

  enableDarkMode(on: boolean) {
    localStorage.setItem('darkMode', String(!!on));
    if (on) {
      document.documentElement.classList.add('dark-theme');
    } else {
      document.documentElement.classList.remove('dark-theme');
    }
  }

  toggleDarkMode() {
    this.enableDarkMode(!this.isDarkMode());
  }




}
