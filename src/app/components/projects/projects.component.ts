import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService } from '../../services/github.service';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  loading = true;
  error: string | null = null;

  constructor(private githubService: GithubService) {}

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.githubService.getFeaturedRepositories(6).subscribe({
      next: (repos) => {
        this.projects = repos;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading projects:', err);
        this.error = 'Failed to load projects from GitHub. Please check your username in github.service.ts';
        this.loading = false;
      }
    });
  }

  getIconForLanguage(language: string): string {
    const icons: { [key: string]: string } = {
      'JavaScript': 'fa-js',
      'TypeScript': 'fa-js',
      'Python': 'fa-python',
      'Java': 'fa-java',
      'C#': 'fa-code',
      'PHP': 'fa-php',
      'Ruby': 'fa-gem',
      'Go': 'fa-code',
      'Rust': 'fa-code',
      'HTML': 'fa-html5',
      'CSS': 'fa-css3',
    };
    return icons[language] || 'fa-code';
  }
}