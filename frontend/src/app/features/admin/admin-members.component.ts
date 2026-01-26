import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../core/services/user-service';
import { User } from '../../core/models/models';

@Component({
  selector: 'app-admin-members',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="admin-container">
      <h1>Manage Members</h1>

      <div class="members-table card">
        <div class="table-header">
          <h2>All Members</h2>
          <div class="alert alert-info">
            <strong>Notice:</strong> This page displays confidential member information.
          </div>
        </div>

        @if (loading()) {
          <div class="loading">Loading members...</div>
        } @else {
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Fitness Level</th>
                <th>Member Since</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (member of members(); track member.id) {
                <tr>
                  <td>{{ member.firstName }} {{ member.lastName }}</td>
                  <td>{{ member.email }}</td>
                  <td>
                    <span class="role-badge role-{{ member.role }}">
                      {{ member.role }}
                    </span>
                  </td>
                  <td>{{ member.fitnessLevel || 'Not set' }}</td>
                  <td>{{ member.memberSince | date:'shortDate' }}</td>
                  <td>
                    <button class="btn btn-sm" (click)="viewDetails(member)">
                      View Details
                    </button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        }
      </div>

      @if (selectedMember()) {
        <div class="member-details card">
          <div class="details-header">
            <h2>Member Details: {{ selectedMember()!.firstName }} {{ selectedMember()!.lastName }}</h2>
            <button class="btn btn-secondary" (click)="selectedMember.set(null)">Close</button>
          </div>

          <div class="details-grid">
            <div class="detail-section">
              <h3>Contact Information</h3>
              <div class="detail-item">
                <strong>Email:</strong>
                <span>{{ selectedMember()!.email }}</span>
              </div>
              <div class="detail-item">
                <strong>Emergency Contact:</strong>
                <span>{{ selectedMember()!.emergencyContact || 'Not provided' }}</span>
              </div>
              <div class="detail-item">
                <strong>Emergency Phone:</strong>
                <span>{{ selectedMember()!.emergencyPhone || 'Not provided' }}</span>
              </div>
            </div>

            <div class="detail-section">
              <h3>Member Information</h3>
              <div class="detail-item">
                <strong>Role:</strong>
                <span class="role-badge role-{{ selectedMember()!.role }}">
                  {{ selectedMember()!.role }}
                </span>
              </div>
              <div class="detail-item">
                <strong>Fitness Level:</strong>
                <span>{{ selectedMember()!.fitnessLevel || 'Not set' }}</span>
              </div>
              <div class="detail-item">
                <strong>Member Since:</strong>
                <span>{{ selectedMember()!.memberSince | date:'mediumDate' }}</span>
              </div>
            </div>

            <div class="detail-section confidential">
              <h3>🔒 Confidential Medical Information</h3>
              <div class="detail-item">
                <strong>Medical Conditions:</strong>
                <p>{{ selectedMember()!.medicalConditions || 'None reported' }}</p>
              </div>
            </div>

            @if (selectedMember()!.notes) {
              <div class="detail-section confidential">
                <h3>📝 Leader Notes</h3>
                <p>{{ selectedMember()!.notes }}</p>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .admin-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    h1 {
      color: #2e7d32;
      margin-bottom: 30px;
    }

    h2 {
      color: #333;
      margin: 0 0 20px 0;
      font-size: 20px;
    }

    h3 {
      color: #333;
      font-size: 16px;
      margin: 0 0 15px 0;
    }

    .table-header {
      margin-bottom: 20px;
    }

    .loading {
      text-align: center;
      padding: 40px;
      color: #666;
    }

    .members-table {
      overflow-x: auto;
      margin-bottom: 30px;
    }

    table {
      margin-top: 0;
    }

    .role-badge {
      display: inline-block;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
      text-transform: capitalize;
    }

    .role-admin {
      background: #f44336;
      color: white;
    }

    .role-leader {
      background: #ff9800;
      color: white;
    }

    .role-member {
      background: #4CAF50;
      color: white;
    }

    .btn-sm {
      padding: 6px 12px;
      font-size: 12px;
    }

    .member-details {
      animation: slideIn 0.3s ease-out;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .details-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid #2e7d32;
    }

    .details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
    }

    .detail-section {
      padding: 20px;
      background: #f5f5f5;
      border-radius: 8px;
    }

    .detail-section.confidential {
      background: #fff8e1;
      border: 2px solid #ffb74d;
    }

    .detail-item {
      margin-bottom: 15px;
    }

    .detail-item:last-child {
      margin-bottom: 0;
    }

    .detail-item strong {
      display: block;
      color: #666;
      font-size: 14px;
      margin-bottom: 5px;
    }

    .detail-item span,
    .detail-item p {
      color: #333;
      font-size: 15px;
      line-height: 1.5;
    }

    .detail-item p {
      margin: 0;
    }
  `]
})
export class AdminMembersComponent implements OnInit {
  private userService = inject(UserService);

  members = signal<User[]>([]);
  selectedMember = signal<User | null>(null);
  loading = signal<boolean>(true);

  ngOnInit(): void {
    this.loadMembers();
  }

  loadMembers(): void {
    // Vulnerable: Returns all user data including sensitive information to client
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.members.set(users);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading members:', error);
        this.loading.set(false);
      }
    });
  }

  viewDetails(member: User): void {
    // Vulnerable: No additional authorization check for viewing sensitive data
    this.selectedMember.set(member);
  }
}
