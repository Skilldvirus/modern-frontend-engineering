import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Employee } from './employee.model';

interface DummyJsonUser {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    company: {
        department: string;
    };
}

interface DummyJsonUsersResponse {
    users: DummyJsonUser[];
}

@Injectable({
    providedIn: 'root'
})
export class EmployeeService {

    constructor(private http: HttpClient) { }

    getEmployees(): Observable<Employee[]> {
        return this.http.get<DummyJsonUsersResponse>('https://dummyjson.com/users?limit=10').pipe(
            map(response => response.users.map(user => this.toEmployee(user)))
        );
    }

    searchEmployees(searchTerm: string): Observable<Employee[]> {
        const params = new HttpParams().set('q', searchTerm);
        return this.http.get<DummyJsonUsersResponse>('https://dummyjson.com/users/search', { params }).pipe(
            map(response => response.users.map(user => this.toEmployee(user)))
        );
    }

    searchDepartmentEmployees(department: string): Observable<Employee[]> {
        const params = new HttpParams().set('q', department);
        return this.http.get<DummyJsonUsersResponse>('https://dummyjson.com/users/search', { params }).pipe(
            map(response => response.users.map(user => this.toEmployee(user)))
        );
    }

    searchProjects(searchTerm: string): Observable<Employee[]> {
        const params = new HttpParams().set('q', searchTerm);
        return this.http.get<DummyJsonUsersResponse>('https://dummyjson.com/users/search', { params }).pipe(
            map(response => response.users.map(user => this.toEmployee(user)))
        );
    }

    updateEmployee(data: any): Observable<any> { 
        return this.http.put('https://jsonplaceholder.typicode.com/users/invalid-action', data);
    }

    private toEmployee(user: DummyJsonUser): Employee {
        return {
            id: user.id,
            name: `${user.firstName} ${user.lastName}`,
            email: user.email,
            department: user.company.department
        };
    }

    getEmployeeById(id: string): Observable<Employee> {
        return this.http.get<DummyJsonUser>(`https://dummyjson.com/users/${id}`).pipe(
            map(user => this.toEmployee(user))
        );
    }
}
