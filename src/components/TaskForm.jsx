import { useState } from 'react'

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Что нужно сделать?"
        aria-label="Новая задача"
        maxLength={200}
      />
      <button type="submit" className="primary" disabled={!text.trim()}>
        Добавить
      </button>
    </form>
  )
}
