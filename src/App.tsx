import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import './App.css'
import CardsList from './components/CardsList'
import CardEditor from './components/CardEditor'
import CardRenderer from './components/CardRenderer'
import type { Card } from './components/CardsList'

const STORAGE_KEY = 'astra-card-editor-cards'

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

const initialCards: Card[] = [
  { id: 'c1', set: 'Base', number: '001', name: 'Explorer', type: 'Unit' },
  { id: 'c2', set: 'Moon', number: '002', name: 'Mage', type: 'Spell' },
]

function loadCards(): Card[] {
  if (typeof window === 'undefined') return initialCards
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialCards
    const parsed = JSON.parse(raw) as Card[]
    if (Array.isArray(parsed) && parsed.every((item) => item && typeof item.id === 'string')) {
      return parsed
    }
  } catch {
    // ignore invalid stored data
  }
  return initialCards
}

function App() {
  const [cards, setCards] = useState<Card[]>(loadCards)
  const [selectedId, setSelectedId] = useState<string | undefined>(() => loadCards()[0]?.id)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const selected = cards.find((c) => c.id === selectedId)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards))
  }, [cards])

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

  function handleExport() {
    const content = JSON.stringify(cards, null, 2)
    const blob = new Blob([content], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'cards.json'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  function handleImportClick() {
    fileInputRef.current?.click()
  }

  async function handleImport(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      const parsed = JSON.parse(text) as Card[]
      if (Array.isArray(parsed) && parsed.every((item) => item && typeof item.id === 'string')) {
        setCards(parsed)
        setSelectedId(parsed[0]?.id)
      }
    } catch {
      // ignore invalid import
    } finally {
      event.target.value = ''
    }
  }

  return (
    <div className="app-shell">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        style={{ display: 'none' }}
        onChange={handleImport}
      />
      <header className="app-toolbar">
        <div className="app-brand">
          <svg className="compass-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 2 L13.5 10 L22 12 L13.5 14 L12 22 L10.5 14 L2 12 L10.5 10 Z" fill="currentColor" opacity="0.15" />
            <path d="M12 2 L13.5 10 L22 12 L13.5 14 L12 22 L10.5 14 L2 12 L10.5 10 Z" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M12 6 V12 M12 12 L16 9 M12 12 L8 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <div>
            <div className="app-title">Astra Incognita Card Editor</div>
            <div className="app-subtitle">Edit cards and preview the result</div>
          </div>
        </div>
        <div className="toolbar-actions">
          <button className="btn xsmall" onClick={handleImportClick}>Import</button>
          <button className="btn xsmall" onClick={handleExport}>Export</button>
        </div>
      </header>
      <div className="card-editor-app">
        <CardsList
          cards={cards}
          selectedId={selectedId}
          onSelect={handleSelect}
          onAdd={handleAdd}
          onDelete={handleDelete}
        />
        <CardEditor card={selected} onChange={handlePatch} />
        <CardRenderer card={selected} />
      </div>
    </div>
  )
}

export default App
