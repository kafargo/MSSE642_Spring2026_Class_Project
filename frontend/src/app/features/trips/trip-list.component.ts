import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TripService } from '../../core/services/trip-service';
import { AuthService } from '../../core/services/auth-service';
import { Trip } from '../../core/models/models';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="trip-list-container">
      <div class="header-section">
        <h1>Available Hiking Trips</h1>
        <p>Explore our upcoming hiking adventures in Georgia and beyond</p>
      </div>

      @if (!authService.isAuthenticated()) {
        <div class="alert alert-info">
          <strong>Guest User:</strong> You can browse trips, but need to <a routerLink="/login">login</a> to register.
        </div>
      }

      @if (loading()) {
        <div class="loading">Loading trips...</div>
      } @else {
        <div class="trips-grid">
          @for (trip of trips(); track trip.id) {
            <div class="trip-card card">
              <div class="trip-header">
                <h2>{{ trip.title }}</h2>
                <span class="badge badge-{{ trip.difficulty }}">
                  {{ trip.difficulty }}
                </span>
              </div>

              <div class="trip-details">
                <p class="description">{{ trip.description }}</p>
                
                <div class="trip-info">
                  <div class="info-item">
                    <strong>📍 Location:</strong> {{ trip.location }}
                  </div>
                  <div class="info-item">
                    <strong>📅 Date:</strong> {{ trip.date | date:'fullDate' }}
                  </div>
                  <div class="info-item">
                    <strong>🥾 Distance:</strong> {{ trip.distance }} miles
                  </div>
                  <div class="info-item">
                    <strong>👥 Capacity:</strong> 
                    {{ trip.currentParticipants }}/{{ trip.maxParticipants }}
                    @if (trip.status === 'full') {
                      <span class="status-full"> (FULL)</span>
                    }
                  </div>
                  @if (trip.cost > 0) {
                    <div class="info-item">
                      <strong>💵 Cost:</strong> {{ '$' + trip.cost }}
                    </div>
                  }
                  <div class="info-item">
                    <strong>👤 Leader:</strong> {{ trip.leaderName }}
                  </div>
                </div>
              </div>

              <div class="trip-actions">
                <a [routerLink]="['/trips', trip.id]" class="btn">View Details</a>
                @if (authService.isAuthenticated() && trip.status === 'open') {
                  <button class="btn btn-primary" (click)="registerForTrip(trip.id)">
                    Register
                  </button>
                }
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .header-section {
      margin-bottom: 30px;
    }

    .header-section h1 {
      color: #2e7d32;
      margin-bottom: 10px;
    }

    .header-section p {
      color: #666;
      font-size: 16px;
    }

    .loading {
      text-align: center;
      padding: 40px;
      font-size: 18px;
      color: #666;
    }

    .trips-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 20px;
    }

    .trip-card {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .trip-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 15px;
      gap: 10px;
    }

    .trip-header h2 {
      font-size: 20px;
      color: #333;
      margin: 0;
      flex: 1;
    }

    .trip-details {
      flex: 1;
    }

    .description {
      color: #666;
      margin-bottom: 15px;
      line-height: 1.5;
    }

    .trip-info {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 20px;
    }

    .info-item {
      font-size: 14px;
      color: #555;
    }

    .status-full {
      color: #f44336;
      font-weight: bold;
    }

    .trip-actions {
      display: flex;
      gap: 10px;
      margin-top: auto;
    }

    .trip-actions .btn {
      flex: 1;
    }

    .btn-primary {
      background: #2e7d32;
    }

    .btn-primary:hover {
      background: #1b5e20;
    }
  `]
})
export class TripListComponent implements OnInit {
  private tripService = inject(TripService);
  authService = inject(AuthService);

  trips = signal<Trip[]>([]);
  loading = signal<boolean>(true);

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.tripService.getAllTrips().subscribe({
      next: (trips) => {
        this.trips.set(trips);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading trips:', error);
        this.loading.set(false);
      }
    });
  }

  registerForTrip(tripId: number): void {
    const user = this.authService.currentUser();
    if (!user) return;

    // Vulnerable: Client can manipulate userId
    this.tripService.registerForTrip(tripId, user.id).subscribe({
      next: () => {
        alert('Successfully registered for trip!');
        this.loadTrips();
      },
      error: (error) => {
        alert('Failed to register for trip');
      }
    });
  }
}
