const initialUsers = [
  { id: 1, name: 'Rahul', status: 'ACTIVE' },
  { id: 2, name: 'Amit', status: 'INACTIVE' },
  { id: 3, name: 'Priya', status: 'ACTIVE' }
];

const employeeSignal = signal(initialUsers);

const activeEmployees = computed(() => employeeSignal().filter(emp => emp.status === 'ACTIVE'));

const totalActiveEmployees = computed(() => activeEmployees().length);

function addEmployee(newEmployee) {
  employeeSignal.update(currentEmployees => [...currentEmployees, newEmployee]);
}

function updateEmployeeStatus(employeeId, newStatus) {
  employeeSignal.update(currentEmployees => 
    currentEmployees.map(emp => 
      emp.id === employeeId ? { ...emp, status: newStatus } : emp
    )
  );
}