interface Employee {
  id: number;
  name: string;
  status: 'ACTIVE' | 'INACTIVE';
}

interface EmployeeState {
  employees: Employee[];
  loading: boolean;
  error: string | null;
}

const initialState: EmployeeState = {
  employees: [
    { id: 1, name: 'Rahul', status: 'ACTIVE' },
    { id: 2, name: 'Amit', status: 'INACTIVE' }
  ],
  loading: false,
  error: null
};

on(updateEmployeeSuccess, (state, { employee }) => {
  const updatedEmployees = state.employees.map(emp =>
    emp.id === employee.id ? { ...emp, status: employee.status } : emp
  );
  return { ...state, employees: updatedEmployees };
})