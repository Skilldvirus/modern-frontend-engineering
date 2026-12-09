import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EmployeeService } from '../data-access/employee.service';

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section>
      <h2>Departments</h2>
    </section>
  `
})
export class DepartmentsComponent implements OnInit {
  private readonly employeeService = inject(EmployeeService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  departments: string[] = [];
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    
    
  }
}
