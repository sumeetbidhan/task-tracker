import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  statusFilter: 'all', // all, active, completed
  searchQuery: '',
  categoryFilter: '',
  priorityFilter: 'all', // all, low, medium, high
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setCategoryFilter: (state, action) => {
      state.categoryFilter = action.payload;
    },
    setPriorityFilter: (state, action) => {
      state.priorityFilter = action.payload;
    },
    clearFilters: (state) => {
      state.statusFilter = 'all';
      state.searchQuery = '';
      state.categoryFilter = '';
      state.priorityFilter = 'all';
    },
  },
});

export const {
  setStatusFilter,
  setSearchQuery,
  setCategoryFilter,
  setPriorityFilter,
  clearFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;

