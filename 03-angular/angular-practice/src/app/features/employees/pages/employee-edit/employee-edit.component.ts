
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeService } from '../../data-access/employee.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-employee-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-edit.component.html',
  styleUrl: './employee-edit.component.css'
})
export class EmployeeEditComponent {
  private fb = inject(FormBuilder);
  private changeDetectorRef = inject(ChangeDetectorRef);
  private router = inject(Router);
  saving = false;
  private employeeService = inject(EmployeeService);
  saveError = '';

  private originalEmployee = {
    name: 'John Doe',
    email: 'john@example.com'
  };

  employeeForm = this.fb.group({
    name: [this.originalEmployee.name],
    email: [this.originalEmployee.email]
  });

  hasUnsavedChanges(): boolean {
    return JSON.stringify(this.employeeForm.getRawValue()) !==
      JSON.stringify(this.originalEmployee);
  }

  canLeave(): boolean {
    if (this.hasUnsavedChanges() ) {
      return confirm('You have unsaved changes. Do you want to leave?');
    }

    return true;
  }

  save(): void {
    if (this.employeeForm.invalid || this.saving) return;

    this.saving = true;
    this.saveError = '';


    this.employeeService.updateEmployee(this.employeeForm.getRawValue()).pipe(
      finalize(() => this.saving = false)).subscribe({
      next: () => {
        this.originalEmployee = this.employeeForm.getRawValue() as {
          name: string;
          email: string;
        };
        this.employeeForm.markAsPristine();
        alert('Employee saved successfully!');
      },
      error: (err) => {
        console.error('Error saving employee:', err);
        this.saveError = 'Failed to save employee. Please try again.';
        this.changeDetectorRef.markForCheck();
      }
    }
    )

    // // Simulate successful save
    // this.originalEmployee = this.employeeForm.getRawValue() as {
    //   name: string;
    //   email: string;
    // };

    // this.employeeForm.markAsPristine();

    // alert('Employee saved successfully!');
  }

  goBack(): void {
    this.router.navigate(['/employees']);
  }
}
