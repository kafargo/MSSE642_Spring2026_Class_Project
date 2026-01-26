export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  memberSince?: Date;
  emergencyContact?: string;
  emergencyPhone?: string;
  medicalConditions?: string; // Sensitive data
  fitnessLevel?: string;
  notes?: string; // Admin/Leader notes - sensitive
}

export type UserRole = 'member' | 'leader' | 'admin';

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface Trip {
  id: number;
  title: string;
  description: string;
  date: Date;
  location: string;
  difficulty: TripDifficulty;
  distance: number; // in miles
  maxParticipants: number;
  minParticipants: number;
  currentParticipants: number;
  leaderId: number;
  leaderName: string;
  cost: number;
  status: TripStatus;
  registeredMembers?: number[];
  waitlist?: number[];
}

export type TripDifficulty = 'easy' | 'moderate' | 'difficult' | 'extreme';
export type TripStatus = 'open' | 'full' | 'cancelled' | 'completed';

export interface TripRegistration {
  tripId: number;
  userId: number;
  status: 'registered' | 'waitlist' | 'attended' | 'dnf' | 'noshow';
  notes?: string;
  registeredAt: Date;
}

export interface PaymentRecord {
  id: number;
  userId: number;
  tripId?: number;
  amount: number;
  type: 'membership' | 'trip';
  status: 'pending' | 'completed' | 'refunded';
  dueDate?: Date;
  paidDate?: Date;
}
