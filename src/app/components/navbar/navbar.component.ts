import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  @Input() darkMode = false;
  @Output() themeToggle = new EventEmitter<void>();

  logoTexts = ['Michael Duisenberg', 'Software Engineer', 'Java Developer', 'Full Stack', 'Backend'];
  currentLogoIndex = 0;
  isMenuOpen = false;

  constructor() {
    setInterval(() => {
      this.currentLogoIndex = (this.currentLogoIndex + 1) % this.logoTexts.length;
    }, 3000);
  }

   toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
