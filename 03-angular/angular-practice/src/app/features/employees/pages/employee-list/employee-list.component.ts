import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Employee } from '../../data-access/employee.model';
import { EmployeeService } from '../../data-access/employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {
  private readonly employeeService = inject(EmployeeService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  employees: Employee[] = [];
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.employeeService.getEmployees().pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: employees => {
        this.employees = employees;
        this.loading = false;
        this.changeDetectorRef.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Error loading employees:', error);
        this.errorMessage = 'Unable to load employees. Please try again.';
        this.loading = false;
        this.changeDetectorRef.markForCheck();
      }
    });
  }
}
