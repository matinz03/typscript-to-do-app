import React, { useRef } from "react";
type NewTodoProps = {
  onAddTodo: (todo: { id: number; text: string }) => void;
};
const NewToDo: React.FC<NewTodoProps> = ({ onAddTodo }) => {
  const textInputRef = useRef<HTMLInputElement>(null);
  const todoSubmitHandler = (event: React.FormEvent) => {
    event.preventDefault();
    const enteredText = textInputRef.current!.value;
    if (enteredText) {
      onAddTodo({ id: enteredText.length, text: enteredText });
      textInputRef.current!.value = ""; // Reset input
    }
  };
  return (
    <form onSubmit={todoSubmitHandler}>
      <div style={{ display: "flex" }}>
        <label htmlFor="todo-text">Todo text</label>
        <input type="text" id="todo-text" ref={textInputRef}></input>
        <button type="submit">Add This</button>
      </div>
    </form>
  );
};

export default NewToDo;
