import { Routes } from '@angular/router';
import { TestComponent } from './test-component/test-component';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('./features/dashboard/dashboard-module').then(m => m.DashboardModule)
  },
  {
    path: 'appointments',
    loadChildren: () => import('./features/appointments/appointments-module').then(m => m.AppointmentsModule)
  },
  {
    path: 'doctors',
    loadChildren: () => import('./features/doctors/doctors-module').then(m => m.DoctorsModule)
  },
  { path: 'test', component: TestComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];
