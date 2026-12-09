import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { Employee } from '../features/employees/data-access/employee.model';
import { employeeResolver } from './employee-resolver';

describe('employeeResolver', () => {
  const executeResolver: ResolveFn<Employee> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => employeeResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
