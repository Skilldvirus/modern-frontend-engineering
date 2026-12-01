import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, finalize, of, switchMap } from 'rxjs';
import { Employee } from '../../data-access/employee.model';
import { EmployeeService } from '../../data-access/employee.service';

@Component({
  selector: 'app-employee-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-search.component.html'
})
export class EmployeeSearchComponent implements OnInit {
  private readonly employeeService = inject(EmployeeService);
  private readonly destroyRef = inject(DestroyRef);

  readonly searchControl = new FormControl('', { nonNullable: true });
  employees: Employee[] = [];
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(searchTerm => {
        this.errorMessage = '';
        this.loading = true;

        return this.employeeService.searchEmployees(searchTerm.trim()).pipe(
          catchError((error: unknown) => {
            console.error('Error fetching employees:', error);
            this.errorMessage = 'Unable to load employees. Please try again.';
            return of([]);
          }),
          finalize(() => this.loading = false)
        );
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(employees => {
      this.employees = employees;
    });
  }
}
