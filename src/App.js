import { useState} from "react";

function App() {
  const [todos, setTodos] = useState ([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if(!input.trim()) return;

    setTodos([
      ...todos,
      { id: Date.now(), text: input, completed: false}
    ]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
        ? {...todo, completed: !todo.completed}
        : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  return (
    <div style={{padding: "40px", maxWidth: "400px"}}>
      <h2>My To Do App</h2>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder = "Add a task"
        />
        <button onClick={addTodo}>Add</button>

        <ul>
          {todos.map(todo => (
            <li key = {todo.id}>
              <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                textDecoration: todo.completed? "line-through": "none",
                cursor: "pointer"
              }}
              >
                {todo.text}
              </span>
              <button onClick={() => deleteTodo(todo.id)}>X</button>
            </li>
          ))}
        </ul>
    </div>
  ) 
}

export default App;
