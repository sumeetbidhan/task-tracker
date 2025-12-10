import { saveState } from '../slices/historySlice';

// Middleware to automatically save state to history on task changes
export const historyMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Save state to history after task-related actions (but not history actions themselves)
  if (
    action.type.startsWith('tasks/') &&
    action.type !== 'tasks/setTasks' && // Don't save when restoring from history
    !action.type.startsWith('history/') // Don't save on history actions
  ) {
    const state = store.getState();
    // Use setTimeout to avoid dispatching during another dispatch
    setTimeout(() => {
      store.dispatch(
        saveState({
          tasks: state.tasks.tasks,
          nextId: state.tasks.nextId,
        })
      );
    }, 0);
  }
  
  return result;
};

