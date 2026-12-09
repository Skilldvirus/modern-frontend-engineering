import { ChangeDetectionStrategy, Component, computed, signal, Signal } from '@angular/core';
import { Employee } from '../features/employees/data-access/employee.model';
import { AddEmployeeCardComponent } from './add-employee-card.component';
import { EmployeeCardComponent } from './employee-card.component';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  templateUrl: './employee-dashboard.html',
  imports: [ EmployeeCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EmployeeDashboardComponent {

  employees = signal<Employee[]>([]);


  
     activeEmployees = computed(() => this.employees().filter(emp => emp.status === 'ACTIVE'));
  

  addEmployee(employee: Employee) {
    this.employees.update(currentEmployees => [...currentEmployees, employee]);
  }
}
