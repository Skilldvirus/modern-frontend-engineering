const employees = [
  { id: 1, name: 'rahul', salary: 50000, status: 'ACTIVE' },
  { id: 2, name: 'amit', salary: 75000, status: 'INACTIVE' },
  { id: 3, name: 'priya', salary: 65000, status: 'ACTIVE' },
  { id: 4, name: 'neha', salary: 90000, status: 'ACTIVE' },
  { id: 5, name: 'rohit', salary: 45000, status: 'INACTIVE' }
];

const activeEmployees = employees.filter(employee => employee.status === 'ACTIVE');

console.log(activeEmployees);

const upperCaseNames = activeEmployees.map(employee => employee.name.toUpperCase());

console.log(upperCaseNames);

const activeEmployeeNames = activeEmployees.map(employee => employee.name).toUpperCase();

console.log(activeEmployeeNames);

const totalactiveSalary = activeEmployees.reduce((total, employee) => total + employee.salary, 0);

console.log(totalactiveSalary);