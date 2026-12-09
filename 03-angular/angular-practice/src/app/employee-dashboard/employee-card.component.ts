import { Component, Input } from '@angular/core';
import { Employee } from '../features/employees/data-access/employee.model';

@Component({
  selector: 'app-employee-card',
  standalone: true,
  template: `
    <article>
      <h2>{{ employee.name }}</h2>
      <p>{{ employee.email }}</p>
      <p>{{ employee.department }}</p>
    </article>
  `
})
export class EmployeeCardComponent {
  @Input({ required: true }) employee!: Employee;
}
