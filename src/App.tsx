import { useState } from 'react'
import './App.css'
import CardsList from './components/CardsList'
import CardEditor from './components/CardEditor'
import CardRenderer from './components/CardRenderer'
import type { Card } from './components/CardsList'

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

const initialCards: Card[] = [
  { id: 'c1', set: 'Base', number: '001', name: 'Explorer', type: 'Unit' },
  { id: 'c2', set: 'Moon', number: '002', name: 'Mage', type: 'Spell' },
]

function App() {
  const [cards, setCards] = useState<Card[]>(initialCards)
  const [selectedId, setSelectedId] = useState<string | undefined>(cards[0]?.id)

  const selected = cards.find((c) => c.id === selectedId)

  function handleAdd() {
    const id = makeId()
    const newCard: Card = { id, set: 'New Set', number: '000', name: 'New Card', type: 'Type' }
    setCards((s) => [newCard, ...s])
    setSelectedId(id)
  }

  function handleDelete(id: string) {
    setCards((s) => s.filter((c) => c.id !== id))
    setSelectedId((cur) => (cur === id ? undefined : cur))
  }

  function handleSelect(id: string) {
    setSelectedId(id)
  }

  function handlePatch(patch: Partial<Card>) {
    if (!selected) return
    setCards((s) => s.map((c) => (c.id === selected.id ? { ...c, ...patch } : c)))
  }

  return (
    <div className="card-editor-app">
      <CardsList cards={cards} selectedId={selectedId} onSelect={handleSelect} onAdd={handleAdd} onDelete={handleDelete} />
      <CardEditor card={selected} onChange={handlePatch} />
      <CardRenderer card={selected} />
    </div>
  )
}

export default App
