import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { User } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    // Vulnerable: Returns sensitive data to client
    return of(this.getMockUsers()).pipe(delay(300));
  }

  getUserById(id: number): Observable<User | undefined> {
    // Vulnerable: No authorization check - anyone can view any user's data
    const user = this.getMockUsers().find(u => u.id === id);
    return of(user).pipe(delay(200));
  }

  updateUser(id: number, userData: Partial<User>): Observable<User> {
    // Vulnerable: Client-side only validation
    // Can be bypassed to update other users' data
    const user = this.getMockUsers().find(u => u.id === id);
    const updated = { ...user, ...userData } as User;
    return of(updated).pipe(delay(300));
  }

  private getMockUsers(): User[] {
    return [
      {
        id: 1,
        email: 'admin@hikingclub.com',
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
        memberSince: new Date('2020-01-01'),
        emergencyContact: 'Jane User',
        emergencyPhone: '404-555-0001',
        fitnessLevel: 'Advanced'
      },
      {
        id: 2,
        email: 'leader@hikingclub.com',
        firstName: 'Trip',
        lastName: 'Leader',
        role: 'leader',
        memberSince: new Date('2021-06-15'),
        emergencyContact: 'Mary Leader',
        emergencyPhone: '404-555-0002',
        medicalConditions: 'First Aid Certified',
        fitnessLevel: 'Expert'
      },
      {
        id: 3,
        email: 'member@hikingclub.com',
        firstName: 'John',
        lastName: 'Doe',
        role: 'member',
        memberSince: new Date('2023-03-20'),
        emergencyContact: 'Jane Doe',
        emergencyPhone: '404-555-0003',
        medicalConditions: 'Asthma - carries inhaler',
        fitnessLevel: 'Intermediate',
        notes: 'Completed 15 hikes. Reliable member.'
      },
      {
        id: 4,
        email: 'member2@hikingclub.com',
        firstName: 'Sarah',
        lastName: 'Smith',
        role: 'member',
        memberSince: new Date('2023-07-10'),
        emergencyContact: 'Tom Smith',
        emergencyPhone: '404-555-0004',
        medicalConditions: 'Diabetes - carries glucose tablets',
        fitnessLevel: 'Beginner',
        notes: 'New member - ensure appropriate difficulty level'
      }
    ];
  }
}
