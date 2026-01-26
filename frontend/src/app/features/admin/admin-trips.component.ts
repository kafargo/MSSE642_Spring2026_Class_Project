import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TripService } from '../../core/services/trip-service';
import { AuthService } from '../../core/services/auth-service';
import { Trip } from '../../core/models/models';

@Component({
  selector: 'app-admin-trips',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-container">
      <h1>Manage Trips</h1>

      <div class="action-bar">
        <button class="btn btn-primary" (click)="showCreateForm = !showCreateForm">
          {{ showCreateForm ? 'Cancel' : '+ Create New Trip' }}
        </button>
      </div>

      @if (showCreateForm) {
        <div class="card create-form">
          <h2>Create New Trip</h2>
          <form (ngSubmit)="createTrip()" #tripForm="ngForm">
            <div class="form-row">
              <div class="form-group">
                <label for="title">Trip Title *</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  [(ngModel)]="newTrip.title"
                  required
                >
              </div>

              <div class="form-group">
                <label for="difficulty">Difficulty *</label>
                <select
                  id="difficulty"
                  name="difficulty"
                  [(ngModel)]="newTrip.difficulty"
                  required
                >
                  <option value="easy">Easy</option>
                  <option value="moderate">Moderate</option>
                  <option value="difficult">Difficult</option>
                  <option value="extreme">Extreme</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="description">Description *</label>
              <textarea
                id="description"
                name="description"
                [(ngModel)]="newTrip.description"
                required
              ></textarea>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="location">Location *</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  [(ngModel)]="newTrip.location"
                  required
                >
              </div>

              <div class="form-group">
                <label for="date">Date *</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  [(ngModel)]="newTrip.date"
                  required
                >
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="distance">Distance (miles) *</label>
                <input
                  type="number"
                  id="distance"
                  name="distance"
                  [(ngModel)]="newTrip.distance"
                  required
                  min="0"
                  step="0.1"
                >
              </div>

              <div class="form-group">
                <label for="cost">Cost ($)</label>
                <input
                  type="number"
                  id="cost"
                  name="cost"
                  [(ngModel)]="newTrip.cost"
                  min="0"
                  step="0.01"
                >
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="minParticipants">Min Participants *</label>
                <input
                  type="number"
                  id="minParticipants"
                  name="minParticipants"
                  [(ngModel)]="newTrip.minParticipants"
                  required
                  min="1"
                >
              </div>

              <div class="form-group">
                <label for="maxParticipants">Max Participants *</label>
                <input
                  type="number"
                  id="maxParticipants"
                  name="maxParticipants"
                  [(ngModel)]="newTrip.maxParticipants"
                  required
                  min="1"
                >
              </div>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary" [disabled]="!tripForm.form.valid">
                Create Trip
              </button>
            </div>
          </form>
        </div>
      }

      <div class="trips-table card">
        <h2>All Trips</h2>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Location</th>
              <th>Difficulty</th>
              <th>Capacity</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (trip of trips(); track trip.id) {
              <tr>
                <td>{{ trip.title }}</td>
                <td>{{ trip.date | date:'shortDate' }}</td>
                <td>{{ trip.location }}</td>
                <td>
                  <span class="badge badge-{{ trip.difficulty }}">
                    {{ trip.difficulty }}
                  </span>
                </td>
                <td>{{ trip.currentParticipants }}/{{ trip.maxParticipants }}</td>
                <td>{{ trip.status }}</td>
                <td>
                  <button class="btn btn-sm" (click)="editTrip(trip)">Edit</button>
                  <button class="btn btn-sm btn-danger" (click)="deleteTrip(trip.id)">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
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
      margin-bottom: 20px;
      font-size: 20px;
    }

    .action-bar {
      margin-bottom: 20px;
    }

    .create-form {
      margin-bottom: 30px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }

    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }

    .form-actions {
      margin-top: 20px;
      display: flex;
      justify-content: flex-end;
    }

    .trips-table {
      overflow-x: auto;
    }

    table {
      margin-top: 0;
    }

    .btn-sm {
      padding: 6px 12px;
      font-size: 12px;
      margin-right: 5px;
    }

    .btn-primary {
      background: #2e7d32;
    }

    .btn-primary:hover:not(:disabled) {
      background: #1b5e20;
    }

    td button {
      margin-right: 5px;
    }
  `]
})
export class AdminTripsComponent implements OnInit {
  private tripService = inject(TripService);
  private authService = inject(AuthService);

  trips = signal<Trip[]>([]);
  showCreateForm = false;
  
  newTrip = {
    title: '',
    description: '',
    location: '',
    date: '',
    difficulty: 'moderate' as const,
    distance: 0,
    cost: 0,
    minParticipants: 5,
    maxParticipants: 15
  };

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.tripService.getAllTrips().subscribe({
      next: (trips) => {
        this.trips.set(trips);
      }
    });
  }

  createTrip(): void {
    const user = this.authService.currentUser();
    if (!user) return;

    const tripData = {
      ...this.newTrip,
      date: new Date(this.newTrip.date),
      leaderId: user.id,
      leaderName: `${user.firstName} ${user.lastName}`
    };

    // Vulnerable: No server-side validation
    this.tripService.createTrip(tripData).subscribe({
      next: () => {
        alert('Trip created successfully!');
        this.showCreateForm = false;
        this.resetForm();
        this.loadTrips();
      },
      error: () => {
        alert('Failed to create trip');
      }
    });
  }

  editTrip(trip: Trip): void {
    // Simplified - in real app would show edit form
    alert(`Edit trip: ${trip.title} (Not implemented in demo)`);
  }

  deleteTrip(id: number): void {
    if (confirm('Are you sure you want to delete this trip?')) {
      // Vulnerable: No authorization check
      this.tripService.deleteTrip(id).subscribe({
        next: () => {
          alert('Trip deleted successfully!');
          this.loadTrips();
        },
        error: () => {
          alert('Failed to delete trip');
        }
      });
    }
  }

  private resetForm(): void {
    this.newTrip = {
      title: '',
      description: '',
      location: '',
      date: '',
      difficulty: 'moderate',
      distance: 0,
      cost: 0,
      minParticipants: 5,
      maxParticipants: 15
    };
  }
}
