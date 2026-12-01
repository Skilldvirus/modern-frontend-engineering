//Signal Practice


import {computed, signal} from '@angular/core';

 const employees = signal([
    {id: 1, name: 'John Doe', department: 'Engineering',active: true},
    {id: 2, name: 'Jane Smith', department: 'Marketing',active: false},
    {id: 3, name: 'Alice Johnson', department: 'Sales',active: true},
]);

console.log('Initial Employees:', employees());


const engineeringEmployees = computed(() => employees().filter(emp => emp.department === 'Engineering'));   
console.log('Engineering Employees:', engineeringEmployees());

employees.set([...employees(), {id: 4, name: 'Bob Brown', department: 'Engineering',active: true}]);
console.log('Updated Employees:', employees());
console.log('Updated Engineering Employees:', engineeringEmployees());  

employees.update(empList => empList.map(emp => emp.id === 4 ? {...emp, department: 'HR'} : emp));

const activeEmployees = computed(() => employees().filter(emp => emp.active));
console.log('Active Employees:', activeEmployees());