const STORAGE_KEY = 'task-tracker-state';

export const localStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Save to localStorage after state-changing actions
  if (
    action.type.startsWith('tasks/') ||
    action.type.startsWith('filters/')
  ) {
    const state = store.getState();
    try {
      const serializedState = JSON.stringify({
        tasks: state.tasks,
        filters: state.filters,
      });
      localStorage.setItem(STORAGE_KEY, serializedState);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }
  
  return result;
};

export const loadStateFromLocalStorage = () => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (serializedState === null) {
      return undefined;
    }
    const parsedState = JSON.parse(serializedState);
    return {
      tasks: parsedState.tasks || { tasks: [], nextId: 1 },
      filters: parsedState.filters || {
        statusFilter: 'all',
        searchQuery: '',
        categoryFilter: '',
        priorityFilter: 'all',
      },
    };
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return undefined;
  }
};

