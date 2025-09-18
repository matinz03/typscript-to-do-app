import React from "react";
interface TodoListProps {
  list: { id: number; text: string }[];
}
const TodoList: React.FC<TodoListProps> = ({ list }) => {
  return (
    <ul>
      {list.map((item) => (
        <li key={item.id}>
          <h6>{item.id} </h6>
          <h3>{item.text}</h3>
        </li>
      ))}
    </ul>
  );
};
export default TodoList;
