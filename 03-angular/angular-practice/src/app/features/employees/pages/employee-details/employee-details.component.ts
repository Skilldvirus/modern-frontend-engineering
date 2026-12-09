import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Employee } from '../../data-access/employee.model';
import { EmployeeService } from '../../data-access/employee.service';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-details.component.html'
})
export class EmployeeDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly employeeService = inject(EmployeeService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  employee: Employee | null = null;
  loading = true;
  errorMessage = '';

  private router = this.route.snapshot.data['employee'];

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id === null || !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
      this.errorMessage = 'Invalid employee ID.';
      this.loading = false;
      return;
    }

    this.employeeService.getEmployeeById(id).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: employee => {
        this.employee = employee;
        this.loading = false;
        this.changeDetectorRef.markForCheck();
      },
      error: (error: unknown) => {
        console.error(`Error loading employee ${id}:`, error);
        this.errorMessage = 'Unable to load this employee.';
        this.loading = false;
        this.changeDetectorRef.markForCheck();
      }
    });
  }
}
