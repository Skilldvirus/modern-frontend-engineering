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

    searchEmployees(searchTerm: string): Observable<Employee[]> {
        const params = new HttpParams().set('q', searchTerm);
        return this.http.get<DummyJsonUsersResponse>('https://dummyjson.com/users/search', { params }).pipe(
            map(response => response.users.map(user => ({
                id: user.id,
                name: `${user.firstName} ${user.lastName}`,
                email: user.email,
                department: user.company.department
            })))
        );
    }

    searchDepartmentEmployees(department: string): Observable<Employee[]> {
        const params = new HttpParams().set('q', department);
        return this.http.get<DummyJsonUsersResponse>('https://dummyjson.com/users/search', { params }).pipe(
            map(response => response.users.map(user => ({
                id: user.id,
                name: `${user.firstName} ${user.lastName}`,
                email: user.email,
                department: user.company.department
            })))
        );
    }

    searchProjects(searchTerm: string): Observable<Employee[]> {
        const params = new HttpParams().set('q', searchTerm);
        return this.http.get<DummyJsonUsersResponse>('https://dummyjson.com/users/search', { params }).pipe(
            map(response => response.users.map(user => ({
                id: user.id,
                name: `${user.firstName} ${user.lastName}`,
                email: user.email,
                department: user.company.department
            })))
        );
    }

    updateEmployee(data: any): Observable<any> { 
        return this.http.put('https://jsonplaceholder.typicode.com/users/1', data);
    }
}
