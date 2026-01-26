import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/trips',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'trips',
    loadComponent: () => import('./features/trips/trip-list.component').then(m => m.TripListComponent)
  },
  {
    path: 'trips/:id',
    loadComponent: () => import('./features/trips/trip-detail.component').then(m => m.TripDetailComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [authGuard]
  },
  {
    path: 'admin/trips',
    loadComponent: () => import('./features/admin/admin-trips.component').then(m => m.AdminTripsComponent),
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'admin/members',
    loadComponent: () => import('./features/admin/admin-members.component').then(m => m.AdminMembersComponent),
    canActivate: [authGuard, adminGuard]
  }
];
