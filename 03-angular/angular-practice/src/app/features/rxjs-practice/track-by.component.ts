import { Component } from "@angular/core";

@Component({
    selector: 'app-track-by',
    template: `
        <div>
            <h2>Track By Component</h2>
            <ul>
               @for ( employee of employees; track  employee.id) {
                <li>{{ employee.name }} - {{ employee.department }}</li>
                } @empty {
                 <li>No employees found.</li>
                }
            </ul>
        
        </div>
    `,
    standalone: true
})
export class TrackByComponent {

employees = [
  { id: 1, name: 'Rahul', department: 'Engineering' },
  { id: 2, name: 'Priya', department: 'Marketing' },
  { id: 3, name: 'Amit', department: 'Sales' }
];

}