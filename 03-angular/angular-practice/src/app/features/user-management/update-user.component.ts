import { Component } from "@angular/core";
import { UserService } from "./user.service";

@Component({
  selector: 'app-update-user',
  template: `<button (click)="changeName()">Change Username</button>`,
})
export class UpdateUserComponent { 

    constructor(private userService: UserService) {
    }

    changeName(): void { 
        this.userService.updateUserName('John Doe');
     }
}