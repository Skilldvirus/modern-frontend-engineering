import {Injectable, signal } from "@angular/core";

@Injectable({
    providedIn: 'root'
})

export class AuthService {

    userRole = signal<'admin' | 'employee'>('employee');

    isAdmin() {
        return this.userRole() === 'admin';
    }

    isloggedIn() {
        return this.userRole() !== null;
    }

}