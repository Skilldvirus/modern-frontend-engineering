import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { EmployeeService } from '../features/employees/data-access/employee.service';
import { Employee } from '../features/employees/data-access/employee.model';

export const employeeResolver: ResolveFn<Employee> = route => {
  const employeeService = inject(EmployeeService);
  const employeeId = route.paramMap.get('id');

  if (employeeId === null) {
    throw new Error('Employee route is missing the employee ID.');
  }

  return employeeService.getEmployeeById(employeeId);
};
