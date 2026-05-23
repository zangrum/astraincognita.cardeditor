import type { Card } from './CardsList'

type Props = {
  card?: Card
  onChange: (patch: Partial<Card>) => void
}

export default function CardEditor({ card, onChange }: Props) {
  if (!card) {
    return (
      <main className="panel editor-panel">
        <div className="panel-empty">No card selected</div>
      </main>
    )
  }

  return (
    <main className="panel editor-panel">
      <div className="panel-header">
        <h3>Edit Card</h3>
      </div>
      <div className="field">
        <label>Set</label>
        <input value={card.set} onChange={(e) => onChange({ set: e.target.value })} />
      </div>
      <div className="field">
        <label>Number</label>
        <input value={card.number} onChange={(e) => onChange({ number: e.target.value })} />
      </div>
      <div className="field">
        <label>Name</label>
        <input value={card.name} onChange={(e) => onChange({ name: e.target.value })} />
      </div>
      <div className="field">
        <label>Type</label>
        <input value={card.type} onChange={(e) => onChange({ type: e.target.value })} />
      </div>
    </main>
  )
}
