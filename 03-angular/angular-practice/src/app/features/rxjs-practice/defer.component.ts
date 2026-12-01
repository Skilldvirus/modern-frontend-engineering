import { Component } from "@angular/core";
import { SignalComponent } from "../signals/signal.component";

@Component({
    selector: 'app-defer',
    templateUrl: './defer.component.html',
    standalone: true,
    imports: [SignalComponent]
})
export class DeferComponent { 

 }