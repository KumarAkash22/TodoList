import {configureStore} from '@reduxjs/toolkit';
import todoReducer from '../features/todos/todoSclices';

export const store = configureStore({
  reducer: {
    todos: todoReducer,
  },
})