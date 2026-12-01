import { Routes } from '@angular/router';
import { EmployeeEditComponent } from './features/employees/pages/employee-edit/employee-edit';
import { EmployeeSearchComponent } from './features/employees/pages/employee-search/employee-search.component';
import { unsavedChangesGuard } from './core/guards/unsaved-changes-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'employees',
    pathMatch: 'full'
  },
  {
    path: 'employees',
    component: EmployeeSearchComponent
  },
  {
    path: 'employee/edit/:id',
    component: EmployeeEditComponent,
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: '**',
    redirectTo: 'employees'
  }
];