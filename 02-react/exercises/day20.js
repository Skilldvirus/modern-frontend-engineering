const employees = [
  { id: 1, name: 'Rahul', salary: 50000 },
  { id: 2, name: 'Amit', salary: 60000 },
  { id: 3, name: 'Priya', salary: 70000 }
];

const updatedEmp  = employees.map(employee => {
  if (employee.id === 2) {
    return { ...employee, name: 'Amit Sharma', salary: 80000 };
  }  else {

    return employee;    

  } });

console.log(updatedEmp);
