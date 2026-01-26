import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, of, throwError } from 'rxjs';
import { User, AuthResponse, LoginRequest } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'current_user';
  
  private currentUserSignal = signal<User | null>(this.getUserFromStorage());
  private isAuthenticatedSignal = signal<boolean>(this.hasToken());
  
  currentUser = this.currentUserSignal.asReadonly();
  isAuthenticated = this.isAuthenticatedSignal.asReadonly();
  
  isAdmin = computed(() => {
    const user = this.currentUserSignal();
    return user?.role === 'admin' || user?.role === 'leader';
  });
  
  isLeader = computed(() => {
    const user = this.currentUserSignal();
    return user?.role === 'leader' || user?.role === 'admin';
  });

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  /**
   * Intentionally simple login - no real backend validation for pen testing
   * This allows for SQL injection testing, brute force attempts, etc.
   */
  login(credentials: LoginRequest): Observable<AuthResponse> {
    // Simulate API call - in reality, this would go to a backend
    // For demo purposes, we'll use mock authentication with vulnerabilities
    
    // Vulnerable: No rate limiting, weak password validation
    const mockUsers: { [key: string]: User } = {
      'admin@hikingclub.com': {
        id: 1,
        email: 'admin@hikingclub.com',
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
        memberSince: new Date('2020-01-01')
      },
      'leader@hikingclub.com': {
        id: 2,
        email: 'leader@hikingclub.com',
        firstName: 'Trip',
        lastName: 'Leader',
        role: 'leader',
        memberSince: new Date('2021-06-15')
      },
      'member@hikingclub.com': {
        id: 3,
        email: 'member@hikingclub.com',
        firstName: 'John',
        lastName: 'Doe',
        role: 'member',
        memberSince: new Date('2023-03-20'),
        medicalConditions: 'Asthma - carries inhaler'
      }
    };

    // Vulnerable: Simple password check (password123 for all users)
    // In real app, this would be hashed and checked on backend
    if (credentials.password === 'password123') {
      const user = mockUsers[credentials.email];
      if (user) {
        const token = this.generateMockToken(user);
        const response: AuthResponse = { token, user };
        
        this.setSession(response);
        return of(response);
      }
    }

    return throwError(() => new Error('Invalid credentials'));
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUserSignal.set(null);
    this.isAuthenticatedSignal.set(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private setSession(authResult: AuthResponse): void {
    // Vulnerable: Storing sensitive data in localStorage (XSS risk)
    localStorage.setItem(this.TOKEN_KEY, authResult.token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(authResult.user));
    
    this.currentUserSignal.set(authResult.user);
    this.isAuthenticatedSignal.set(true);
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  private getUserFromStorage(): User | null {
    const userJson = localStorage.getItem(this.USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  }

  private generateMockToken(user: User): string {
    // Vulnerable: Predictable token generation
    // Real app should use JWT with proper signing
    return `token_${user.id}_${Date.now()}`;
  }
}
