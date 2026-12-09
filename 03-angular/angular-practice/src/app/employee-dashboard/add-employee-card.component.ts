import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee } from '../features/employees/data-access/employee.model';

@Component({
  selector: 'app-add-employee-card',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="add-employee-card" aria-labelledby="add-employee-heading">
      <h2 id="add-employee-heading">Add Employee</h2>

      <form [formGroup]="employeeForm" (ngSubmit)="addEmployee()">
        <label for="employee-name">Name</label>
        <input id="employee-name" formControlName="name" required>

        <label for="employee-email">Email</label>
        <input id="employee-email" type="email" formControlName="email" required>

        <label for="employee-department">Department</label>
        <input id="employee-department" formControlName="department" required>

        <button type="submit" [disabled]="employeeForm.invalid">Add Employee</button>
      </form>
    </section>
  `,
  styles: `
    .add-employee-card {
      max-width: 28rem;
      margin-block: 1.5rem;
      padding: 1rem;
      border: 1px solid #d1d5db;
      border-radius: 0.5rem;
    }

    form {
      display: grid;
      gap: 0.5rem;
    }
  `
})
export class AddEmployeeCardComponent {
  @Output() readonly employeeAdded = new EventEmitter<Omit<Employee, 'id'>>();

  readonly employeeForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    department: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  addEmployee(): void {
    if (this.employeeForm.invalid) {
      return;
    }

    this.employeeAdded.emit({
      ...this.employeeForm.getRawValue(),
      status: 'ACTIVE'
    });
    this.employeeForm.reset();
  }
}
