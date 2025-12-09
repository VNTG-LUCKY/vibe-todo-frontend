import { useState } from 'react';
import './TodoList.css';

const TodoList = ({ todos, onUpdate, onDelete }) => {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const handleEdit = (todo) => {
    setEditingId(todo._id);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
  };

  const handleSave = async (id) => {
    if (!editTitle.trim()) {
      alert('제목을 입력해주세요.');
      return;
    }

    try {
      await onUpdate(id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      });
      handleCancel();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleToggleComplete = async (todo) => {
    try {
      await onUpdate(todo._id, {
        completed: !todo.completed,
      });
    } catch (error) {
      alert(error.message);
    }
  };

  if (todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <p>할일이 없습니다. 새로운 할일을 추가해보세요!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <div
          key={todo._id}
          className={`todo-item ${todo.completed ? 'completed' : ''}`}
        >
          {editingId === todo._id ? (
            <div className="todo-edit-form">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="제목"
                className="edit-input"
              />
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="설명 (선택사항)"
                className="edit-textarea"
                rows="3"
              />
              <div className="edit-actions">
                <button
                  onClick={() => handleSave(todo._id)}
                  className="btn-save"
                >
                  저장
                </button>
                <button
                  onClick={handleCancel}
                  className="btn-cancel"
                >
                  취소
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="todo-content">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo)}
                  className="todo-checkbox"
                />
                <div className="todo-text">
                  <h3 className="todo-title">{todo.title}</h3>
                  {todo.description && (
                    <p className="todo-description">{todo.description}</p>
                  )}
                  <span className="todo-date">
                    {new Date(todo.createdAt).toLocaleDateString('ko-KR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
              <div className="todo-actions">
                <button
                  onClick={() => handleEdit(todo)}
                  className="btn-edit"
                  disabled={todo.completed}
                >
                  수정
                </button>
                <button
                  onClick={() => onDelete(todo._id)}
                  className="btn-delete"
                >
                  삭제
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default TodoList;


