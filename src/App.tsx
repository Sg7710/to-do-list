import { useState, type ChangeEvent } from "react";

type Todo = {
  id: number;
  title: string;
  status: "未着手" | "着手" | "完了";
};

type InputFormProps = {
  todoTitle: string;
  handleSetTodoTitle: (e: ChangeEvent<HTMLInputElement>) => void;
  handleAddTodo: () => void;
};

const InputForm = ({ todoTitle, handleSetTodoTitle, handleAddTodo }: InputFormProps) => {
  return (
    <section>
      <h2>新しいタスクを追加</h2>
      <label>
        タイトル
        <input type="text" value={todoTitle} onChange={handleSetTodoTitle} />
      </label>
      <button type="button" onClick={handleAddTodo}>
        作成
      </button>
    </section>
  );
};

const EditForm = () => {
  return (
    <section>
      <h2>編集フォーム</h2>
      <div>
        <label htmlFor="edit-title">新しいタイトル</label>
        <input id="edit-title" type="text" placeholder="例: 買い物に行く" />
      </div>
      <div>
        <button type="button">編集を保存</button>
        <button type="button">キャンセル</button>
      </div>
    </section>
  );
};

const filterOptions = [
  { value: "all", label: "すべて" },
  { value: "notStarted", label: "未着手" },
  { value: "inProgress", label: "作業中" },
  { value: "done", label: "完了" },
];

const Filter = () => {
  return (
    <section>
      <h2>フィルター</h2>
      <select>
        {filterOptions.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </section>
  );
};

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [todoTitle, setTodoTitle] = useState("");
  const [todoId, setTodoId] = useState(1);

  const handleSetTodoTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTodoTitle(e.target.value);
  };

  const handleAddTodo = () => {
    if (!todoTitle.trim()) {
      return;
    }
    setTodos((currentTodos) => [
      ...currentTodos,
      { id: todoId, title: todoTitle, status: "未着手" },
    ]);
    setTodoId((currentId) => currentId + 1);
    setTodoTitle("");
  };

  const handleDeleteTodo = (targetTodo: Todo) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== targetTodo.id));
  };

  return (
    <main>
      <h1>ToDo リスト</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.title}</span>
            <select value={todo.status}>
              <option value="未着手">未着手</option>
              <option value="着手">着手</option>
              <option value="完了">完了</option>
            </select>
            <button type="button">編集ボタン</button>
            <button type="button" onClick={() => handleDeleteTodo(todo)}>
              削除ボタン
            </button>
          </li>
        ))}
      </ul>

      <InputForm
        todoTitle={todoTitle}
        handleSetTodoTitle={handleSetTodoTitle}
        handleAddTodo={handleAddTodo}
      />

      <EditForm />
      <Filter />
    </main>
  );
};

export default App;
