import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, updateTodo, setCurrentEditTodo } from '../features/todos/todoSclices'

function AddTodo() {
  const [input, setInput] = useState('')
  const dispatch = useDispatch()

  const currentEditTodo = useSelector((state) => state.todos.currentEditTodo)

  // Fill input when editing
  useEffect(() => {
    if (currentEditTodo) {
      setInput(currentEditTodo.text)
    } else {
      setInput('')
    }
  }, [currentEditTodo])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (input.trim() === '') return

    if (currentEditTodo) {
      // Editing mode
      dispatch(updateTodo({ id: currentEditTodo.id, newText: input }))
      dispatch(setCurrentEditTodo(null))
    } else {
      // Add mode
      dispatch(addTodo(input))
    }

    setInput('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-x-3 mt-12">
      <input
        type="text"
        className="bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3"
        placeholder="Enter a Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className={`text-white ${currentEditTodo ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-indigo-500 hover:bg-indigo-600'} border-0 py-2 px-6 rounded text-lg`}
      >
        {currentEditTodo ? 'Update Todo' : 'Add Todo'}
      </button>
    </form>
  )
}

export default AddTodo
