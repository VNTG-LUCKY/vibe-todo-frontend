import { useState, useEffect } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { getTodos, createTodo, updateTodo, deleteTodo } from './services/api';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 할일 목록 불러오기
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message || '할일 목록을 불러오는데 실패했습니다.');
      console.error('할일 목록 불러오기 오류:', err);
    } finally {
      setLoading(false);
    }
  };

  // 컴포넌트 마운트 시 할일 목록 불러오기
  useEffect(() => {
    fetchTodos();
  }, []);

  // 할일 추가
  const handleCreateTodo = async (todoData) => {
    try {
      const newTodo = await createTodo(todoData);
      setTodos((prevTodos) => [newTodo, ...prevTodos]);
    } catch (err) {
      throw err;
    }
  };

  // 할일 수정
  const handleUpdateTodo = async (id, todoData) => {
    try {
      const updatedTodo = await updateTodo(id, todoData);
      setTodos((prevTodos) =>
        prevTodos.map((todo) => (todo._id === id ? updatedTodo : todo))
      );
    } catch (err) {
      throw err;
    }
  };

  // 할일 삭제
  const handleDeleteTodo = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) {
      return;
    }

    try {
      await deleteTodo(id);
      setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== id));
    } catch (err) {
      alert(err.message || '할일 삭제에 실패했습니다.');
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1>📝 할일 관리</h1>
          <p>할일을 추가하고 관리하세요</p>
        </header>

        <TodoForm onSubmit={handleCreateTodo} />

        {loading ? (
          <div className="loading">할일 목록을 불러오는 중...</div>
        ) : error ? (
          <div className="error">
            <p>❌ {error}</p>
            <button onClick={fetchTodos} className="btn-retry">
              다시 시도
            </button>
          </div>
        ) : (
          <TodoList
            todos={todos}
            onUpdate={handleUpdateTodo}
            onDelete={handleDeleteTodo}
          />
        )}
      </div>
    </div>
  );
}

export default App;
