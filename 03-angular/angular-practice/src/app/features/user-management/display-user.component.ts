import { Component } from "@angular/core";
import { UserService } from "./user.service";

@Component({
  selector: 'app-display-user',
  template: `
    <div>
      <h2>Current User: {{ userName }}</h2>
    </div>
  `,
})
export class DisplayUserComponent { 
    userName: string = '';

    constructor( private userService: UserService) { }

    ngOnInit(): void {
        this.userService.userName$.subscribe((name: string) => {
            this.userName = name;
        });
    }
}