import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  past: [],
  present: null,
  future: [],
  maxHistorySize: 50,
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    saveState: (state, action) => {
      if (state.present !== null) {
        state.past.push(state.present);
        if (state.past.length > state.maxHistorySize) {
          state.past.shift();
        }
      }
      state.present = action.payload;
      state.future = [];
    },
    undo: (state) => {
      if (state.past.length > 0) {
        state.future.unshift(state.present);
        state.present = state.past.pop();
      }
    },
    redo: (state) => {
      if (state.future.length > 0) {
        state.past.push(state.present);
        state.present = state.future.shift();
      }
    },
    clearHistory: (state) => {
      state.past = [];
      state.future = [];
      state.present = null;
    },
  },
});

export const { saveState, undo, redo, clearHistory } = historySlice.actions;

export default historySlice.reducer;

