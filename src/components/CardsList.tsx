export type Card = {
  id: string
  set: string
  number: string
  name: string
  type: string
}

type Props = {
  cards: Card[]
  selectedId?: string
  onSelect: (id: string) => void
  onAdd: () => void
  onDelete: (id: string) => void
}

export default function CardsList({ cards, selectedId, onSelect, onAdd, onDelete }: Props) {
  return (
    <aside className="panel list-panel">
      <div className="panel-header">
        <h3>Cards</h3>
        <div>
          <button onClick={onAdd} className="btn small">+ Add</button>
        </div>
      </div>
      <ul className="cards-list">
        {cards.map((c) => (
          <li
            key={c.id}
            className={c.id === selectedId ? 'selected' : ''}
            onClick={() => onSelect(c.id)}
          >
            <div className="card-line">
              <strong>{c.name || '(unnamed)'}</strong>
              <span className="muted">{c.set} #{c.number}</span>
            </div>
            <div className="card-actions">
              <button className="btn xsmall" onClick={(e) => { e.stopPropagation(); onDelete(c.id) }}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  )
}
