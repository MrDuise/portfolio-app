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

  logoTexts = ['Michael Duisenberg', 'Software Engineer', 'Java Developer', 'C# Developer', 'Full Stack Dev'];
  currentLogoIndex = 0;

  constructor() {
    setInterval(() => {
      this.currentLogoIndex = (this.currentLogoIndex + 1) % this.logoTexts.length;
    }, 3000);
  }
}