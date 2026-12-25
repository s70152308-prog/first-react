const OPTIONS = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'done', label: 'Выполненные' },
]

export default function Filters({ value, counts, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Фильтр задач">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label} <span>{counts[option.value]}</span>
        </button>
      ))}
    </div>
  )
}
