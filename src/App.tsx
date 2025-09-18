import { useState } from "react";
import TodoList from "./components/TodoList";
import NewToDo from "./components/NewToDo";
import "./App.css";
type Todo = { id: number; text: string };

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addToList = (todo: Todo) => {
    setTodos((prevTodos) => [...prevTodos, todo]);
  };

  return (
    <>
      <div
        style={{
          width: "100vw",
          alignContent: "center",
          textAlign: "center",
          display: "flex",
          justifyContent: "center",
          justifyItems: "center",
        }}
      >
        <div className="todo-container">
          <NewToDo onAddTodo={addToList} />
          <TodoList list={todos} />
        </div>
      </div>
    </>
  );
}

export default App;
