import type { Card } from './CardsList'

type Props = {
  card?: Card
}

export default function CardRenderer({ card }: Props) {
  if (!card) {
    return (
      <aside className="panel render-panel">
        <div className="panel-empty">Select a card to preview</div>
      </aside>
    )
  }

  return (
    <aside className="panel render-panel">
      <div className="card-preview">
        <div className="card-header">
          <div className="card-set">{card.set}</div>
          <div className="card-number">#{card.number}</div>
        </div>
        <h2 className="card-name">{card.name}</h2>
        <div className="card-type">{card.type}</div>
      </div>
    </aside>
  )
}
