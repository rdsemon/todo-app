import type { TodoType } from "../assets/types/type";
import TodoItems from "./Todolist";

type Props = {
  todos: TodoType[];
  handleDeleteTodos: (id: string) => void;
  handleUpdateTodo: (data: TodoType) => void;
};

export default function Todo({
  todos,
  handleDeleteTodos,
  handleUpdateTodo,
}: Props) {
  return (
    <div>
      {todos.length === 0 ? (
        <p>Enter your first Todo</p>
      ) : (
        <ul>
          {todos.map((item) => (
            <TodoItems
              key={item.id}
              todo={item}
              handleClick={handleDeleteTodos}
              handleUpdateTodo={handleUpdateTodo}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
