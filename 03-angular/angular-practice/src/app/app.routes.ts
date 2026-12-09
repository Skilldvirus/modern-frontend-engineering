import { Routes } from '@angular/router';
import { adminMatchGuard } from './core/guards/admin-match-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'employees',
    pathMatch: 'full'
  },
  {
    path: 'employees',
    loadChildren: () =>
      import('./features/employees/employee.routes')
        .then(m => m.employeeRoutes),
    data: { preload: true }
  },
  {
    path: 'dashboard',
    canMatch: [adminMatchGuard],
    loadComponent: () =>
      import('./admin-dashboard/admin-dashboard.component')
        .then(m => m.AdminDashboardComponent),
      data: { preload: true }
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./employee-dashboard/employee-dashboard.component')
        .then(m => m.EmployeeDashboardComponent),
        data: { preload: false }
  },
  {
    path: '**',
    redirectTo: 'employees'
  }
];