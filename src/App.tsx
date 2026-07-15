import Todo from "./components/Todo";
import Form from "./components/Form";
import { useState } from "react";
import type { TodoType } from "./assets/types/type";
function App() {
  const [todos, setTodo] = useState<TodoType[]>([]);
  const [editValue, setEditValue] = useState<TodoType | null>(null);

  console.log(editValue);

  const handleAddAndUpdateTodo = (data: TodoType) => {
    if (editValue) {
      setTodo((prev) =>
        prev.map((todo) =>
          editValue.id === todo.id ? { ...todo, item: data.item } : todo,
        ),
      );
      setEditValue(null);
    } else {
      setTodo((prev) => [...prev, data]);
    }
  };

  const handleDeleteTodos = (id: number) => {
    setTodo((prev) => prev.filter((item) => item.id !== id));
  };

  const handleupdateTodo = (data: TodoType) => {
    setEditValue(data);
  };

  return (
    <div>
      <h1>Todo project</h1>
      <Form onSubmitTodo={handleAddAndUpdateTodo} editValue={editValue} />
      <Todo
        todos={todos}
        handleDeleteTodos={handleDeleteTodos}
        handleUpdateTodo={handleupdateTodo}
      />
    </div>
  );
}

export default App;
