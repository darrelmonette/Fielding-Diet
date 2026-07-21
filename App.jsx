import { useEffect, useMemo, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'fielding-diet-entries-v1'
const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snack']

// ---- storage helpers -------------------------------------------------------

function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveEntries(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  } catch {
    // Storage full or unavailable — nothing we can safely do here.
  }
}

// ---- date helpers ----------------------------------------------------------

function dayKey(iso) {
  return iso.slice(0, 10) // YYYY-MM-DD
}

function formatDayHeading(key) {
  const [y, m, d] = key.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const today = new Date()
  const yesterday = new Date()
  yesterday.setDate(today.getDate() - 1)

  const sameDay = (a, b) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()

  if (sameDay(date, today)) return 'Today'
  if (sameDay(date, yesterday)) return 'Yesterday'
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })
}

function makeId() {
  return `${Date.now()}-${Math.floor(Math.random() * 1e6)}`
}

// ---- component -------------------------------------------------------------

export default function App() {
  const [entries, setEntries] = useState(loadEntries)
  const [name, setName] = useState('')
  const [mealType, setMealType] = useState('Breakfast')
  const [calories, setCalories] = useState('')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    saveEntries(entries)
  }, [entries])

  function addEntry(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return

    const entry = {
      id: makeId(),
      name: trimmed,
      mealType,
      calories: calories === '' ? null : Number(calories),
      notes: notes.trim(),
      at: new Date().toISOString(),
    }
    setEntries((prev) => [entry, ...prev])
    setName('')
    setCalories('')
    setNotes('')
  }

  function removeEntry(id) {
    setEntries((prev) => prev.filter((entry) => entry.id !== id))
  }

  // Group entries by day, newest day first, newest entry first within a day.
  const grouped = useMemo(() => {
    const sorted = [...entries].sort((a, b) => (a.at < b.at ? 1 : -1))
    const map = new Map()
    for (const entry of sorted) {
      const key = dayKey(entry.at)
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(entry)
    }
    return Array.from(map.entries())
  }, [entries])

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <h1 className="app-title">Fielding&rsquo;s Diet</h1>
          <p className="app-subtitle">
            {entries.length === 0
              ? 'Log the first meal below'
              : `${entries.length} ${entries.length === 1 ? 'entry' : 'entries'} logged`}
          </p>
        </div>
      </header>

      <main className="content">
        <form className="card add-form" onSubmit={addEntry}>
          <label className="field">
            <span className="field__label">What did he eat?</span>
            <input
              className="field__input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Oatmeal with banana"
              autoComplete="off"
              enterKeyHint="done"
            />
          </label>

          <div className="field">
            <span className="field__label">Meal</span>
            <div className="segmented" role="group" aria-label="Meal type">
              {MEAL_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className={
                    'segmented__btn' +
                    (mealType === type ? ' segmented__btn--active' : '')
                  }
                  onClick={() => setMealType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="field-row">
            <label className="field field--calories">
              <span className="field__label">Calories (optional)</span>
              <input
                className="field__input"
                type="number"
                inputMode="numeric"
                min="0"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                placeholder="—"
              />
            </label>
          </div>

          <label className="field">
            <span className="field__label">Notes (optional)</span>
            <input
              className="field__input"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How he felt, portion size, reactions…"
              autoComplete="off"
            />
          </label>

          <button className="btn-primary" type="submit" disabled={!name.trim()}>
            Add entry
          </button>
        </form>

        {grouped.length === 0 ? (
          <div className="empty">
            <div className="empty__emoji" aria-hidden="true">🍎</div>
            <p className="empty__title">No entries yet</p>
            <p className="empty__text">
              Add what Fielding eats and it&rsquo;ll show up here, grouped by day.
              Everything saves right on this device.
            </p>
          </div>
        ) : (
          grouped.map(([key, dayEntries]) => {
            const dayCalories = dayEntries.reduce(
              (sum, e) => sum + (e.calories || 0),
              0,
            )
            return (
              <section className="day" key={key}>
                <div className="day__header">
                  <h2 className="day__title">{formatDayHeading(key)}</h2>
                  {dayCalories > 0 && (
                    <span className="day__total">{dayCalories} cal</span>
                  )}
                </div>
                <ul className="entry-list">
                  {dayEntries.map((entry) => (
                    <li className="card entry" key={entry.id}>
                      <div className="entry__main">
                        <div className="entry__top">
                          <span className="badge">{entry.mealType}</span>
                          <span className="entry__time">
                            {formatTime(entry.at)}
                          </span>
                        </div>
                        <p className="entry__name">{entry.name}</p>
                        {entry.notes && (
                          <p className="entry__notes">{entry.notes}</p>
                        )}
                      </div>
                      <div className="entry__side">
                        {entry.calories != null && (
                          <span className="entry__cal">{entry.calories}</span>
                        )}
                        <button
                          className="entry__delete"
                          type="button"
                          onClick={() => removeEntry(entry.id)}
                          aria-label={`Delete ${entry.name}`}
                        >
                          ✕
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })
        )}
      </main>

      <footer className="app-footer">
        Saved on this device only · v0.1
      </footer>
    </div>
  )
}
