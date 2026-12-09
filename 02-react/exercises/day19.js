const tasks = [
  { id: 1, title: 'Angular', completed: true, xp: 50 },
  { id: 2, title: 'React', completed: false, xp: 30 },
  { id: 3, title: 'JavaScript', completed: true, xp: 70 },
  { id: 4, title: 'TypeScript', completed: true, xp: 40 },
  { id: 5, title: 'AWS', completed: false, xp: 100 }
];

const completedTasks = tasks.filter(task => task.completed);

const totalXP = completedTasks.reduce((total, task) => total + task.xp, 0);

const completedTaskTitles = completedTasks.map(task => task.title);

const pendingTasks = tasks.filter(task => !task.completed);