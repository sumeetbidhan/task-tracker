import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './slices/tasksSlice';
import filtersReducer from './slices/filtersSlice';
import historyReducer from './slices/historySlice';
import { localStorageMiddleware, loadStateFromLocalStorage } from './middleware/localStorageMiddleware';
import { historyMiddleware } from './middleware/historyMiddleware';

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    filters: filtersReducer,
    history: historyReducer,
  },
  preloadedState: loadStateFromLocalStorage(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['tasks/addTask', 'tasks/updateTask', 'tasks/deleteTask'],
      },
    }).concat(localStorageMiddleware, historyMiddleware),
});

// TypeScript types would go here if using TypeScript

