import { useSelector, useDispatch } from 'react-redux'
import { removeTodo, setCurrentEditTodo } from '../features/todos/todoSclices'

function Todos() {
  const todos = useSelector((state) => state.todos.todos)
  const dispatch = useDispatch()

  return (
    <>
      <div className="text-white text-xl mt-8 mb-4">Todos</div>
      <ul className="list-none">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
          >
            <div className="text-white">{todo.text}</div>
            <div className="flex gap-2">
              {/* Edit button */}
              <button
                onClick={() => dispatch(setCurrentEditTodo(todo))}
                className="text-white bg-yellow-500 py-1 px-3 rounded hover:bg-yellow-600"
              >
                ✏️
              </button>

              {/* Delete button */}
              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="text-white bg-red-500 py-1 px-3 rounded hover:bg-red-600"
              >
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Todos
