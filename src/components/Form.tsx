import { useState, useEffect } from "react";
import type { TodoType } from "../assets/types/type";

type Props = {
  onSubmitTodo: (data: TodoType) => void;
  editValue?: TodoType | null;
};

export default function Form({ onSubmitTodo, editValue }: Props) {
  type FormData = {
    item: string;
    id: string;
  };

  const [form, setFomr] = useState<FormData>({
    id: new Date().toISOString(),
    item: "",
  });

  useEffect(() => {
    if (editValue) {
      setFomr(editValue);
    }
  }, [editValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFomr((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmitTodo(form);
    setFomr({ id: Date.now(), item: "" });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="number">Number</label>
          <br />
          <input
            type="number"
            name="id"
            value={form.id}
            placeholder="enter todo items number"
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="item">Itme</label>
          <br />
          <input
            type="text"
            name="item"
            value={form.item}
            placeholder="enter the item name"
            onChange={handleChange}
          />
        </div>

        <div>
          <button type="submit">{editValue ? "update" : "submit"}</button>
        </div>
      </form>
    </div>
  );
}
