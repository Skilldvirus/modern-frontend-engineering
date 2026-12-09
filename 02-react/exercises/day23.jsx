
const initialTasks = [
  { id: 1, title: 'Learn JavaScript', completed: true },
  { id: 2, title: 'Learn React', completed: false },
  { id: 3, title: 'Learn Angular', completed: true },
  { id: 4, title: 'Learn TypeScript', completed: false },
  { id: 5, title: 'Learn AWS', completed: true }
];

function TaskList() {
    const [tasks, setTasks] = useState(initialTasks);

    const filters = {
        all: () => true,
        completed: task => task.completed,
        pending: task => !task.completed
    };

    const [filter, setFilter] = useState('all');

    const filteredTasks = tasks.filter(filters[filter]);

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
    };

   return (
      <div>
         <h2>Task List</h2>
         <div>
            <button onClick={() => handleFilterChange('all')}>All</button>
            <button onClick={() => handleFilterChange('completed')}>Completed</button>
            <button onClick={() => handleFilterChange('pending')}>Pending</button>
         </div>
         <ul>
            {filteredTasks.map(task => (
               <li key={task.id}>
                  {task.title} - {task.completed ? 'Completed' : 'Pending'}
               </li>
            ))}
         </ul>
      </div>
   );
}