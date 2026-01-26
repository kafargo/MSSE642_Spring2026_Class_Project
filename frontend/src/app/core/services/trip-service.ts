import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { Trip, TripRegistration } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class TripService {
  private tripsSignal = signal<Trip[]>(this.getMockTrips());
  trips = this.tripsSignal.asReadonly();

  constructor(private http: HttpClient) {}

  getAllTrips(): Observable<Trip[]> {
    // Simulate API call with mock data
    return of(this.getMockTrips()).pipe(delay(300));
  }

  getTripById(id: number): Observable<Trip | undefined> {
    const trip = this.getMockTrips().find(t => t.id === id);
    return of(trip).pipe(delay(200));
  }

  registerForTrip(tripId: number, userId: number): Observable<boolean> {
    // Vulnerable: No proper authorization check on client side
    // Client can manipulate userId to register others
    console.log(`Registering user ${userId} for trip ${tripId}`);
    return of(true).pipe(delay(300));
  }

  createTrip(trip: Partial<Trip>): Observable<Trip> {
    const newTrip: Trip = {
      id: Date.now(),
      title: trip.title || '',
      description: trip.description || '',
      date: trip.date || new Date(),
      location: trip.location || '',
      difficulty: trip.difficulty || 'moderate',
      distance: trip.distance || 0,
      maxParticipants: trip.maxParticipants || 15,
      minParticipants: trip.minParticipants || 5,
      currentParticipants: 0,
      leaderId: trip.leaderId || 0,
      leaderName: trip.leaderName || '',
      cost: trip.cost || 0,
      status: 'open'
    };
    return of(newTrip).pipe(delay(300));
  }

  updateTrip(id: number, trip: Partial<Trip>): Observable<Trip> {
    // Vulnerable: No validation of who can update
    const existingTrip = this.getMockTrips().find(t => t.id === id);
    const updatedTrip = { ...existingTrip, ...trip } as Trip;
    return of(updatedTrip).pipe(delay(300));
  }

  deleteTrip(id: number): Observable<boolean> {
    // Vulnerable: No proper authorization
    console.log(`Deleting trip ${id}`);
    return of(true).pipe(delay(300));
  }

  private getMockTrips(): Trip[] {
    return [
      {
        id: 1,
        title: 'Stone Mountain Loop',
        description: 'A beautiful 5-mile loop around Stone Mountain with stunning views of Atlanta.',
        date: new Date('2026-02-15'),
        location: 'Stone Mountain, GA',
        difficulty: 'easy',
        distance: 5,
        maxParticipants: 20,
        minParticipants: 5,
        currentParticipants: 12,
        leaderId: 2,
        leaderName: 'Trip Leader',
        cost: 0,
        status: 'open',
        registeredMembers: [3, 4, 5]
      },
      {
        id: 2,
        title: 'Blood Mountain Challenge',
        description: 'Challenging hike to the highest peak on the Appalachian Trail in Georgia. Requires good fitness.',
        date: new Date('2026-03-01'),
        location: 'Blairsville, GA',
        difficulty: 'difficult',
        distance: 8,
        maxParticipants: 15,
        minParticipants: 4,
        currentParticipants: 10,
        leaderId: 2,
        leaderName: 'Trip Leader',
        cost: 0,
        status: 'open'
      },
      {
        id: 3,
        title: 'Amicalola Falls Adventure',
        description: 'Visit Georgia\'s tallest waterfall with a moderate hike featuring 600 stairs.',
        date: new Date('2026-02-28'),
        location: 'Dawsonville, GA',
        difficulty: 'moderate',
        distance: 6,
        maxParticipants: 25,
        minParticipants: 8,
        currentParticipants: 25,
        leaderId: 2,
        leaderName: 'Trip Leader',
        cost: 0,
        status: 'full'
      },
      {
        id: 4,
        title: 'Grand Canyon Expedition',
        description: 'Week-long backpacking trip through the Grand Canyon. Paid excursion with limited spots.',
        date: new Date('2026-05-10'),
        location: 'Grand Canyon, AZ',
        difficulty: 'extreme',
        distance: 45,
        maxParticipants: 10,
        minParticipants: 6,
        currentParticipants: 7,
        leaderId: 1,
        leaderName: 'Admin User',
        cost: 1500,
        status: 'open'
      }
    ];
  }
}
