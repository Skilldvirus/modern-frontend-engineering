const initialTasks = [ {
  id: 1,
  title: 'Learn React',
  completed: false
}]

function taskCard({task}) {
   const [setTask, setTasks] = useState(initialTasks);

    onToggleTask = (taskId) => {
      const updatedTasks = setTask.map(task => {
        if (task.id === taskId) {
          return { ...task, completed: !task.completed };
        }
        return task;
      });
      setTasks(updatedTasks);
    };

   return (
      <div>
         <h3>{task.title}</h3>
         <p>{task.completed ? 'Completed' : 'Pending'}</p>
      

      <button onClick={() => onToggleTask(task.id)}>Toggle Task</button>
    </div>
   )
}