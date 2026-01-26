import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header>
      <nav>
        <div class="nav-brand">
          <a routerLink="/">🥾 Georgia Hiking Club</a>
        </div>
        
        <div class="nav-links">
          <a routerLink="/trips" routerLinkActive="active">Trips</a>
          
          @if (authService.isAuthenticated()) {
            <a routerLink="/profile" routerLinkActive="active">Profile</a>
            
            @if (authService.isAdmin()) {
              <div class="dropdown">
                <button class="dropbtn">Admin</button>
                <div class="dropdown-content">
                  <a routerLink="/admin/trips">Manage Trips</a>
                  <a routerLink="/admin/members">Manage Members</a>
                </div>
              </div>
            }
            
            <button class="btn btn-secondary" (click)="logout()">Logout</button>
            <span class="user-info">{{ authService.currentUser()?.firstName }}</span>
          } @else {
            <a routerLink="/login" class="btn">Login</a>
          }
        </div>
      </nav>
    </header>
  `,
  styles: [`
    header {
      background: #2e7d32;
      color: white;
      padding: 0;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    nav {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 20px;
      height: 60px;
    }

    .nav-brand a {
      font-size: 20px;
      font-weight: bold;
      color: white;
      text-decoration: none;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .nav-links a {
      color: white;
      text-decoration: none;
      padding: 8px 12px;
      border-radius: 4px;
      transition: background 0.3s;
    }

    .nav-links a:hover,
    .nav-links a.active {
      background: rgba(255, 255, 255, 0.2);
    }

    .user-info {
      font-size: 14px;
      padding: 8px 12px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 4px;
    }

    .dropdown {
      position: relative;
      display: inline-block;
    }

    .dropbtn {
      background: transparent;
      color: white;
      padding: 8px 12px;
      border: none;
      cursor: pointer;
      border-radius: 4px;
      transition: background 0.3s;
    }

    .dropbtn:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    .dropdown-content {
      display: none;
      position: absolute;
      background: white;
      min-width: 180px;
      box-shadow: 0 8px 16px rgba(0,0,0,0.2);
      border-radius: 4px;
      overflow: hidden;
      top: 100%;
      left: 0;
      z-index: 1;
    }

    .dropdown-content a {
      color: #333;
      padding: 12px 16px;
      text-decoration: none;
      display: block;
    }

    .dropdown-content a:hover {
      background: #f5f5f5;
    }

    .dropdown:hover .dropdown-content {
      display: block;
    }

    .btn {
      padding: 8px 16px;
      font-size: 14px;
    }
  `]
})
export class HeaderComponent {
  authService = inject(AuthService);
  private router = inject(Router);

  logout(): void {
    this.authService.logout();
  }
}
