import { useState } from 'react'

export default function TaskItem({ task, onUpdate, onRemove }) {
  const [draft, setDraft] = useState(null)
  const isEditing = draft !== null

  function save(event) {
    event.preventDefault()
    const trimmed = draft.trim()
    if (trimmed) onUpdate(task.id, { text: trimmed })
    setDraft(null)
  }

  if (isEditing) {
    return (
      <li className="item">
        <form className="form" onSubmit={save}>
          <input
            autoFocus
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => event.key === 'Escape' && setDraft(null)}
            aria-label="Текст задачи"
            maxLength={200}
          />
          <button type="submit" className="primary">
            Сохранить
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className={task.done ? 'item done' : 'item'}>
      <label>
        <input
          type="checkbox"
          checked={task.done}
          onChange={(event) => onUpdate(task.id, { done: event.target.checked })}
        />
        <span>{task.text}</span>
      </label>
      <button type="button" className="link" onClick={() => setDraft(task.text)}>
        Изменить
      </button>
      <button type="button" className="link danger" onClick={() => onRemove(task.id)}>
        Удалить
      </button>
    </li>
  )
}
