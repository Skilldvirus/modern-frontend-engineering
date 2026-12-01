import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs/internal/BehaviorSubject";


@Injectable({
  providedIn: 'root'
})
export class UserService { 

    private userNameSubject = new BehaviorSubject<string>('Guest');

    userName$ = this.userNameSubject.asObservable();

    updateUserName(newUserName: string): void {
        this.userNameSubject.next(newUserName);
    }

    

}