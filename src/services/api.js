// 환경변수에서 API 기본 URL 가져오기 (없으면 기본값 사용)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/todos';

// 모든 할일 조회
export const getTodos = async () => {
  try {
    const response = await fetch(API_BASE_URL);
    const result = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || '할일 목록을 불러오는데 실패했습니다.');
    }
    
    return result.data;
  } catch (error) {
    console.error('할일 조회 오류:', error);
    throw error;
  }
};

// 할일 생성
export const createTodo = async (todoData) => {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todoData),
    });
    
    const result = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || '할일 생성에 실패했습니다.');
    }
    
    return result.data;
  } catch (error) {
    console.error('할일 생성 오류:', error);
    throw error;
  }
};

// 할일 수정
export const updateTodo = async (id, todoData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todoData),
    });
    
    const result = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || '할일 수정에 실패했습니다.');
    }
    
    return result.data;
  } catch (error) {
    console.error('할일 수정 오류:', error);
    throw error;
  }
};

// 할일 삭제
export const deleteTodo = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    
    const result = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || '할일 삭제에 실패했습니다.');
    }
    
    return result.data;
  } catch (error) {
    console.error('할일 삭제 오류:', error);
    throw error;
  }
};


