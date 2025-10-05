import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class GithubService {
  private readonly GITHUB_API = 'https://api.github.com';
  private readonly USERNAME = 'MrDuise'; // CHANGE THIS to your GitHub username

  constructor(private http: HttpClient) {}

  getRepositories(): Observable<Project[]> {
    return this.http.get<Project[]>(
      `${this.GITHUB_API}/users/${this.USERNAME}/repos?sort=updated&per_page=100`
    ).pipe(
      map(repos => repos
        //.filter(repo => !repo.fork) // Exclude forked repos
        .sort((a, b) => b.stargazers_count - a.stargazers_count) // Sort by stars
      )
    );
  }

  getFeaturedRepositories(count: number = 6): Observable<Project[]> {
    return this.getRepositories().pipe(
      map(repos => repos.slice(0, count))
    );
  }
}