export const filterTasks = (tasks, filters) => {
  let filtered = [...tasks];

  // Filter by status
  if (filters.statusFilter === 'active') {
    filtered = filtered.filter((task) => !task.completed);
  } else if (filters.statusFilter === 'completed') {
    filtered = filtered.filter((task) => task.completed);
  }

  // Filter by search query
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (filters.categoryFilter) {
    filtered = filtered.filter((task) => task.category === filters.categoryFilter);
  }

  // Filter by priority
  if (filters.priorityFilter !== 'all') {
    filtered = filtered.filter((task) => task.priority === filters.priorityFilter);
  }

  return filtered;
};

export const getTaskStatistics = (tasks) => {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const active = total - completed;
  const highPriority = tasks.filter((task) => task.priority === 'high' && !task.completed).length;
  const mediumPriority = tasks.filter((task) => task.priority === 'medium' && !task.completed).length;
  const lowPriority = tasks.filter((task) => task.priority === 'low' && !task.completed).length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    completed,
    active,
    highPriority,
    mediumPriority,
    lowPriority,
    completionRate,
  };
};

export const getUniqueCategories = (tasks) => {
  const categories = tasks
    .map((task) => task.category)
    .filter((cat) => cat && cat.trim() !== '');
  return [...new Set(categories)];
};

export const exportTasks = (tasks) => {
  const dataStr = JSON.stringify(tasks, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `tasks-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const importTasks = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const tasks = JSON.parse(e.target.result);
        resolve(tasks);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Error reading file'));
    reader.readAsText(file);
  });
};

