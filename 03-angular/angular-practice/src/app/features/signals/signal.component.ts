import { Component, computed, effect, OnInit, signal } from "@angular/core";

@Component({
    selector: 'app-signal',
    template: `
        <div>
            <h2>Signal Component</h2>
            <p>Count: {{ count() }}</p>
            <p>Double Count: {{ doubleCount() }}</p>
            <button (click)="increment()">Increment</button>
        </div>
    `,
})
export class SignalComponent implements OnInit {
    ngOnInit(): void {
        console.log('SignalComponent initialized');
    }

     count = signal(0);

     doubleCount = computed(() => this.count() * 2);

     constructor() {
        effect(() => {
            console.log('Count changed:', this.count());
        });
    }

    increment() {
        this.count.update((value) => value + 1);
    }

}