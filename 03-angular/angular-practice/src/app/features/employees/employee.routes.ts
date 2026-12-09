import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '../../core/guards/unsaved-changes-guard';
import { employeeResolver } from '../../employees/employee-resolver';
import { EmployeeLayoutComponent } from './layout/employee-layout/employee-layout.component';

export const employeeRoutes: Routes = [

  {
    path: '',
    component: EmployeeLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./pages/employee-list/employee-list.component')
            .then(m => m.EmployeeListComponent)
      },
      {
        path: 'search',
        loadComponent: () =>
          import('./pages/employee-search/employee-search.component')
            .then(m => m.EmployeeSearchComponent)
      },
      {
        path: ':id/edit',
        loadComponent: () =>
          import('./pages/employee-edit/employee-edit.component')
            .then(m => m.EmployeeEditComponent),
        canDeactivate: [unsavedChangesGuard]
      },
      {
        path: 'departments',
        loadComponent: () =>
          import('./departments/departments.component')
            .then(m => m.DepartmentsComponent)
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./pages/employee-details/employee-details.component')
            .then(m => m.EmployeeDetailsComponent)
      },
      {
        path :'details/:id',
        loadComponent: () =>
          import('./pages/employee-details/employee-details.component')
            .then(m => m.EmployeeDetailsComponent),
        resolve: {
          employee: employeeResolver
        }
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'list'
      }
    ]
  }
];
