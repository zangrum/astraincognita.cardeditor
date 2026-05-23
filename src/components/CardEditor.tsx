import type { Card } from './CardsList'

type Props = {
  card?: Card
  onChange: (patch: Partial<Card>) => void
}

const SET_OPTIONS = ['Base', 'Moon', 'Shadow', 'Astral', 'Void']
const TYPE_OPTIONS = ['Unit', 'Spell', 'Artifact', 'Terrain', 'Event']

export default function CardEditor({ card, onChange }: Props) {
  if (!card) {
    return (
      <main className="panel editor-panel">
        <div className="panel-empty">No card selected</div>
      </main>
    )
  }

  const setOptions = SET_OPTIONS.includes(card.set) ? SET_OPTIONS : [card.set, ...SET_OPTIONS]
  const typeOptions = TYPE_OPTIONS.includes(card.type) ? TYPE_OPTIONS : [card.type, ...TYPE_OPTIONS]

  return (
    <main className="panel editor-panel">
      <div className="panel-header">
        <h3>Edit Card</h3>
      </div>
      <div className="field">
        <label htmlFor="set-select">Set</label>
        <select
          id="set-select"
          value={card.set}
          onChange={(e) => onChange({ set: e.target.value })}
        >
          {setOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="number-input">Number</label>
        <input
          id="number-input"
          value={card.number}
          onChange={(e) => onChange({ number: e.target.value })}
        />
      </div>
      <div className="field">
        <label htmlFor="name-input">Name</label>
        <input
          id="name-input"
          value={card.name}
          onChange={(e) => onChange({ name: e.target.value })}
        />
      </div>
      <div className="field">
        <label htmlFor="type-select">Type</label>
        <select
          id="type-select"
          value={card.type}
          onChange={(e) => onChange({ type: e.target.value })}
        >
          {typeOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    </main>
  )
}
