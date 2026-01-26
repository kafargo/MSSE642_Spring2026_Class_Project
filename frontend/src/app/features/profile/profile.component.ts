import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth-service';
import { UserService } from '../../core/services/user-service';
import { User } from '../../core/models/models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="profile-container">
      <h1>My Profile</h1>

      @if (successMessage()) {
        <div class="success">
          {{ successMessage() }}
        </div>
      }

      @if (user()) {
        <div class="profile-card card">
          <h2>Personal Information</h2>
          
          <form (ngSubmit)="saveProfile()" #profileForm="ngForm">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  [(ngModel)]="user()!.firstName"
                  required
                >
              </div>

              <div class="form-group">
                <label for="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  [(ngModel)]="user()!.lastName"
                  required
                >
              </div>
            </div>

            <div class="form-group">
              <label for="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                [(ngModel)]="user()!.email"
                required
                disabled
              >
              <small>Email cannot be changed</small>
            </div>

            <div class="form-group">
              <label for="emergencyContact">Emergency Contact Name</label>
              <input
                type="text"
                id="emergencyContact"
                name="emergencyContact"
                [(ngModel)]="user()!.emergencyContact"
              >
            </div>

            <div class="form-group">
              <label for="emergencyPhone">Emergency Contact Phone</label>
              <input
                type="tel"
                id="emergencyPhone"
                name="emergencyPhone"
                [(ngModel)]="user()!.emergencyPhone"
                placeholder="404-555-0123"
              >
            </div>

            <div class="form-group">
              <label for="fitnessLevel">Fitness Level</label>
              <select
                id="fitnessLevel"
                name="fitnessLevel"
                [(ngModel)]="user()!.fitnessLevel"
              >
                <option value="">Select fitness level</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>

            <div class="form-group">
              <label for="medicalConditions">Medical Conditions</label>
              <textarea
                id="medicalConditions"
                name="medicalConditions"
                [(ngModel)]="user()!.medicalConditions"
                placeholder="List any medical conditions trip leaders should be aware of..."
              ></textarea>
              <small>This information is confidential and only visible to trip leaders</small>
            </div>

            @if (authService.isAdmin()) {
              <div class="admin-section">
                <h3>Admin/Leader Notes</h3>
                <div class="form-group">
                  <label for="notes">Private Notes</label>
                  <textarea
                    id="notes"
                    name="notes"
                    [(ngModel)]="user()!.notes"
                    placeholder="Performance notes, screening information..."
                  ></textarea>
                </div>
              </div>
            }

            <div class="form-actions">
              <button type="submit" class="btn btn-primary" [disabled]="!profileForm.form.valid">
                Save Changes
              </button>
            </div>
          </form>
        </div>

        <div class="info-card card">
          <h3>Membership Information</h3>
          <div class="info-grid">
            <div class="info-item">
              <strong>Member Since:</strong>
              <span>{{ user()!.memberSince | date:'mediumDate' }}</span>
            </div>
            <div class="info-item">
              <strong>Role:</strong>
              <span class="role-badge">{{ user()!.role }}</span>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .profile-container {
      max-width: 800px;
      margin: 0 auto;
    }

    h1 {
      color: #2e7d32;
      margin-bottom: 30px;
    }

    h2 {
      color: #333;
      margin-bottom: 20px;
      font-size: 20px;
    }

    h3 {
      color: #333;
      margin: 20px 0 15px 0;
      font-size: 16px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }

    @media (max-width: 600px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }

    .form-group small {
      display: block;
      margin-top: 5px;
      color: #666;
      font-size: 12px;
    }

    .form-group input:disabled {
      background: #f5f5f5;
      cursor: not-allowed;
    }

    .admin-section {
      margin-top: 30px;
      padding-top: 30px;
      border-top: 2px solid #2e7d32;
      background: #f5f5f5;
      padding: 20px;
      border-radius: 4px;
    }

    .form-actions {
      margin-top: 30px;
      display: flex;
      justify-content: flex-end;
    }

    .btn-primary {
      background: #2e7d32;
      padding: 12px 30px;
    }

    .btn-primary:hover:not(:disabled) {
      background: #1b5e20;
    }

    .info-card {
      margin-top: 20px;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .info-item strong {
      color: #666;
      font-size: 14px;
    }

    .info-item span {
      color: #333;
      font-size: 16px;
    }

    .role-badge {
      display: inline-block;
      padding: 4px 12px;
      background: #2e7d32;
      color: white;
      border-radius: 4px;
      font-size: 14px;
      text-transform: capitalize;
    }
  `]
})
export class ProfileComponent implements OnInit {
  authService = inject(AuthService);
  private userService = inject(UserService);

  user = signal<User | null>(null);
  successMessage = signal<string>('');

  ngOnInit(): void {
    const currentUser = this.authService.currentUser();
    if (currentUser) {
      // Vulnerable: Fetching user by ID from URL could allow viewing other profiles
      this.userService.getUserById(currentUser.id).subscribe({
        next: (user) => {
          if (user) {
            this.user.set(user);
          }
        }
      });
    }
  }

  saveProfile(): void {
    const userData = this.user();
    if (!userData) return;

    // Vulnerable: Client can modify userId to update other users' profiles
    this.userService.updateUser(userData.id, userData).subscribe({
      next: () => {
        this.successMessage.set('Profile updated successfully!');
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: (error) => {
        alert('Failed to update profile');
      }
    });
  }
}
