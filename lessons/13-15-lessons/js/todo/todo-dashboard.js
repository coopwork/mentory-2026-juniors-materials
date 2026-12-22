

export function updateTodoDashboard(todos) {
  const stats = document.querySelectorAll('.stat-card__value[data-stat]');
  const data = {
    total: todos.length,
    active: todos.filter(todo => !todo.completed).length,
    completed: todos.filter(todo => todo.completed).length,
  };

  const tasks_bar = document.querySelector('.tasks__count[data-visible-count]');
  tasks_bar.textContent = data.total;

  stats.forEach(stat => {
    const key = stat.getAttribute('data-stat');
    stat.textContent = data[key];
  });
}