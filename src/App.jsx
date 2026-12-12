import { useEffect, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'todo-app-tasks'

// 从浏览器的 localStorage 读取上次保存的任务列表
function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

// 小积木组件：负责展示单条任务（勾选框 + 文字 + 删除按钮）
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <label className="todo-label">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className={todo.completed ? 'todo-text completed' : 'todo-text'}>
          {todo.text}
        </span>
      </label>
      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
      >
        删除
      </button>
    </li>
  )
}

function App() {
  // 状态 1：任务列表（初始值从 localStorage 读取）
  const [todos, setTodos] = useState(loadTodos)
  // 状态 2：输入框当前正在输入的文字
  const [inputText, setInputText] = useState('')

  // 只要 todos 发生变化，就自动同步保存到 localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  // 添加新任务（支持按回车或点击“添加”按钮触发）
  function handleAddTodo(event) {
    event.preventDefault()
    const trimmed = inputText.trim()
    if (!trimmed) return

    const newTodo = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    }
    setTodos([newTodo, ...todos])
    setInputText('')
  }

  // 切换单条任务的“已完成”状态
  function handleToggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  // 删除单条任务
  function handleDeleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  // 清理所有已完成的任务
  function handleClearCompleted() {
    setTodos(todos.filter((todo) => !todo.completed))
  }

  const completedCount = todos.filter((todo) => todo.completed).length

  return (
    <main className="todo-card">
      <header className="todo-header">
        <h1 className="todo-title">极简待办清单</h1>
        <p className="todo-subtitle">数据自动保存在本地浏览器，刷新不会丢失</p>
      </header>

      <form className="todo-form" onSubmit={handleAddTodo}>
        <input
          type="text"
          className="todo-input"
          placeholder="输入待办任务，按回车或点添加..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button type="submit" className="add-btn">
          添加
        </button>
      </form>

      {todos.length === 0 ? (
        <p className="empty-state">还没有任务，试着在上面添加第一条吧！</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
            />
          ))}
        </ul>
      )}

      {todos.length > 0 && (
        <footer className="todo-footer">
          <span>
            共 {todos.length} 项 · 已完成 {completedCount} 项
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              className="clear-btn"
              onClick={handleClearCompleted}
            >
              清空已完成
            </button>
          )}
        </footer>
      )}
    </main>
  )
}

export default App
