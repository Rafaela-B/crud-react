import { configureStore } from '@reduxjs/toolkit';
import tarefasReducer from './slices/tarefasSlice';

export const store = configureStore({
  reducer: {
    tarefas: tarefasReducer,
  },
});