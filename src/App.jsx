import { useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskItem from './components/TaskItem.jsx'
import Filters from './components/Filters.jsx'
import { useLocalStorage } from './useLocalStorage.js'

const EMPTY_TEXT = {
  all: 'Задач пока нет. Добавьте первую.',
  active: 'Активных задач нет.',
  done: 'Выполненных задач пока нет.',
}

export default function App() {
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const [filter, setFilter] = useState('all')

  const doneCount = tasks.filter((task) => task.done).length
  const counts = {
    all: tasks.length,
    active: tasks.length - doneCount,
    done: doneCount,
  }
  const visibleTasks = tasks.filter(
    (task) => filter === 'all' || task.done === (filter === 'done'),
  )

  function addTask(text) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
    setTasks((prev) => [{ id, text, done: false }, ...prev])
  }

  function updateTask(id, changes) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...changes } : task)),
    )
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  function clearDone() {
    setTasks((prev) => prev.filter((task) => !task.done))
  }

  return (
    <main className="app">
      <header className="header">
        <h1>Мои задачи</h1>
        {tasks.length > 0 && (
          <p>
            Выполнено {doneCount} из {tasks.length}
          </p>
        )}
      </header>

      <TaskForm onAdd={addTask} />
      <Filters value={filter} counts={counts} onChange={setFilter} />

      {visibleTasks.length > 0 ? (
        <ul className="list">
          {visibleTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onUpdate={updateTask}
              onRemove={removeTask}
            />
          ))}
        </ul>
      ) : (
        <p className="empty">{EMPTY_TEXT[filter]}</p>
      )}

      {doneCount > 0 && (
        <button type="button" className="link" onClick={clearDone}>
          Удалить выполненные
        </button>
      )}
    </main>
  )
}
