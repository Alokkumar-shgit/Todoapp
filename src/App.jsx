import { useState, useEffecte, useEffect } from 'react'
import './App.css'
import { TodoProvider } from './contexts';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem'

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [...prev, { id: Date.now(), ...todo, completed: false }]);
  }
  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...todo } : t)));
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  const toggleComplete = (id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  useEffect(() => {
    // localStorage.getItem("todos")// it return in String format.
    //It give direct js.
    const todos = JSON.parse(localStorage.getItem("todos"))
    if (todos && todos.length > 0) {

      setTodos(todos);  //If we have todos in the localstorage then only we will set it to the state.
    }
  }, []); //If we define the todos which we want to store in the localstorage and then that tech. we can use means(In the  Dependencies we can define that but their might be Creates a problem.)

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))

  }, [todos])



  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add todoItem here */}
            {todos.map((todo) => (
              <div key={todo.id}
                className='w-full'>
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App
