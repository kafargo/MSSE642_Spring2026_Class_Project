import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TripService } from '../../core/services/trip-service';
import { AuthService } from '../../core/services/auth-service';
import { Trip } from '../../core/models/models';

@Component({
  selector: 'app-trip-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="trip-detail-container">
      <a routerLink="/trips" class="back-link">← Back to Trips</a>

      @if (loading()) {
        <div class="loading">Loading trip details...</div>
      } @else if (trip()) {
        <div class="trip-detail card">
          <div class="trip-header">
            <h1>{{ trip()!.title }}</h1>
            <span class="badge badge-{{ trip()!.difficulty }}">
              {{ trip()!.difficulty }}
            </span>
          </div>

          <div class="trip-content">
            <div class="main-info">
              <h2>About This Trip</h2>
              <p class="description">{{ trip()!.description }}</p>

              <h3>Trip Details</h3>
              <div class="details-grid">
                <div class="detail-item">
                  <strong>Location</strong>
                  <span>{{ trip()!.location }}</span>
                </div>
                <div class="detail-item">
                  <strong>Date</strong>
                  <span>{{ trip()!.date | date:'fullDate' }}</span>
                </div>
                <div class="detail-item">
                  <strong>Distance</strong>
                  <span>{{ trip()!.distance }} miles</span>
                </div>
                <div class="detail-item">
                  <strong>Difficulty</strong>
                  <span>{{ trip()!.difficulty }}</span>
                </div>
                <div class="detail-item">
                  <strong>Participants</strong>
                  <span>{{ trip()!.currentParticipants }}/{{ trip()!.maxParticipants }}</span>
                </div>
                <div class="detail-item">
                  <strong>Min Required</strong>
                  <span>{{ trip()!.minParticipants }}</span>
                </div>
                <div class="detail-item">
                  <strong>Trip Leader</strong>
                  <span>{{ trip()!.leaderName }}</span>
                </div>
                @if (trip()!.cost > 0) {
                  <div class="detail-item">
                    <strong>Cost</strong>
                    <span>\${{ trip()!.cost }}</span>
                  </div>
                }
              </div>

              @if (authService.isAuthenticated() && trip()!.status === 'open') {
                <div class="action-section">
                  <button class="btn btn-primary btn-large" (click)="register()">
                    Register for This Trip
                  </button>
                </div>
              } @else if (trip()!.status === 'full') {
                <div class="alert alert-warning">
                  This trip is currently full. You can join the waiting list.
                </div>
              } @else if (!authService.isAuthenticated()) {
                <div class="alert alert-info">
                  Please <a routerLink="/login">login</a> to register for this trip.
                </div>
              }
            </div>

            <div class="sidebar">
              <div class="info-box">
                <h3>What to Bring</h3>
                <ul>
                  <li>Water (at least 2 liters)</li>
                  <li>Snacks and lunch</li>
                  <li>Appropriate hiking shoes</li>
                  <li>Weather-appropriate clothing</li>
                  <li>First aid kit</li>
                  <li>Sunscreen and hat</li>
                </ul>
              </div>

              @if (trip()!.difficulty === 'difficult' || trip()!.difficulty === 'extreme') {
                <div class="info-box warning">
                  <h3>⚠️ Important Notice</h3>
                  <p>This is a {{ trip()!.difficulty }} hike. Please ensure you are in good physical condition and have appropriate hiking experience.</p>
                </div>
              }
            </div>
          </div>
        </div>
      } @else {
        <div class="card">
          <h2>Trip Not Found</h2>
          <p>The requested trip could not be found.</p>
          <a routerLink="/trips" class="btn">View All Trips</a>
        </div>
      }
    </div>
  `,
  styles: [`
    .trip-detail-container {
      max-width: 900px;
      margin: 0 auto;
    }

    .back-link {
      display: inline-block;
      margin-bottom: 20px;
      color: #2e7d32;
      text-decoration: none;
    }

    .back-link:hover {
      text-decoration: underline;
    }

    .trip-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 30px;
      gap: 20px;
    }

    .trip-header h1 {
      color: #2e7d32;
      margin: 0;
    }

    .trip-content {
      display: grid;
      grid-template-columns: 1fr 300px;
      gap: 30px;
    }

    @media (max-width: 768px) {
      .trip-content {
        grid-template-columns: 1fr;
      }
    }

    .description {
      font-size: 16px;
      line-height: 1.6;
      color: #555;
      margin-bottom: 30px;
    }

    h2 {
      color: #333;
      margin-bottom: 15px;
    }

    h3 {
      color: #333;
      font-size: 18px;
      margin: 20px 0 15px 0;
    }

    .details-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin-bottom: 30px;
    }

    @media (max-width: 600px) {
      .details-grid {
        grid-template-columns: 1fr;
      }
    }

    .detail-item {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .detail-item strong {
      color: #666;
      font-size: 14px;
      font-weight: 600;
    }

    .detail-item span {
      color: #333;
      font-size: 16px;
    }

    .action-section {
      margin-top: 30px;
      padding-top: 30px;
      border-top: 1px solid #ddd;
    }

    .btn-large {
      padding: 15px 30px;
      font-size: 16px;
    }

    .btn-primary {
      background: #2e7d32;
    }

    .btn-primary:hover {
      background: #1b5e20;
    }

    .sidebar {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .info-box {
      background: #f5f5f5;
      padding: 20px;
      border-radius: 8px;
    }

    .info-box.warning {
      background: #fff8e1;
      border: 1px solid #ffb74d;
    }

    .info-box h3 {
      margin-top: 0;
      font-size: 16px;
    }

    .info-box ul {
      margin: 0;
      padding-left: 20px;
    }

    .info-box li {
      margin-bottom: 8px;
      color: #555;
    }

    .info-box p {
      margin: 0;
      font-size: 14px;
      color: #555;
      line-height: 1.5;
    }

    .loading {
      text-align: center;
      padding: 40px;
      font-size: 18px;
      color: #666;
    }
  `]
})
export class TripDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private tripService = inject(TripService);
  authService = inject(AuthService);

  trip = signal<Trip | undefined>(undefined);
  loading = signal<boolean>(true);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadTrip(id);
  }

  loadTrip(id: number): void {
    this.tripService.getTripById(id).subscribe({
      next: (trip) => {
        this.trip.set(trip);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading trip:', error);
        this.loading.set(false);
      }
    });
  }

  register(): void {
    const user = this.authService.currentUser();
    const currentTrip = this.trip();
    
    if (!user || !currentTrip) return;

    this.tripService.registerForTrip(currentTrip.id, user.id).subscribe({
      next: () => {
        alert('Successfully registered for trip!');
      },
      error: (error) => {
        alert('Failed to register for trip');
      }
    });
  }
}
