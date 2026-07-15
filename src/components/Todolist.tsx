import type { TodoType } from "../assets/types/type";

type Props = {
  todo: TodoType;
  handleClick: (id: string) => void;
  handleUpdateTodo: (data: TodoType) => void;
};

export default function Todolist({
  todo,
  handleClick,
  handleUpdateTodo,
}: Props) {
  return (
    <li>
      <div>
        {todo.item}
        <br />
        <button onClick={() => handleUpdateTodo(todo)}>updata</button>
        <button onClick={() => handleClick(todo.id)}>Delete</button>
      </div>
    </li>
  );
}
