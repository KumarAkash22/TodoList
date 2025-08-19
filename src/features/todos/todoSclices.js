// features/todos/todoSclices.js
import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  todos: [{id:1, text:"Hello World"}],
  currentEditTodo: null,
}

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload,
      }
      state.todos.push(todo)
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload)
    },
    updateTodo: (state, action) => {
      const { id, newText } = action.payload
      const todo = state.todos.find((t) => t.id === id)
      if (todo) {
        todo.text = newText
      }
    },
    setCurrentEditTodo: (state, action) => {
      state.currentEditTodo = action.payload
    },
  },
})

export const { addTodo, removeTodo, updateTodo, setCurrentEditTodo } = todoSlice.actions
export default todoSlice.reducer
