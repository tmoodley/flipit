'use client'
import { useState } from 'react'
import { CARDS, CardType, Card } from '@/lib/gameData'
import GameCard from '@/components/GameCard'
import Toast from '@/components/Toast'

type Filter = 'all' | CardType

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all',    label: 'All' },
  { id: 'btc',    label: 'Bitcoin' },
  { id: 'gold',   label: 'Gold' },
  { id: 'event',  label: 'Event' },
  { id: 'hybrid', label: 'Hybrid' },
]

const ACTIVE_STYLES: Record<string, React.CSSProperties> = {
  all:    { background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.2)', color: 'var(--text)' },
  btc:    { background: 'var(--btc-dim)',    borderColor: 'var(--btc-border)',    color: 'var(--btc)' },
  gold:   { background: 'var(--gold-dim)',   borderColor: 'var(--gold-border)',   color: 'var(--gold)' },
  event:  { background: 'var(--event-dim)',  borderColor: 'var(--event-border)',  color: 'var(--event)' },
  hybrid: { background: 'var(--hybrid-dim)', borderColor: 'var(--hybrid-border)', color: 'var(--hybrid)' },
}

export default function DeckPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const [toast, setToast] = useState<{ msg: string; type: CardType | null }>({ msg: '', type: null })

  const filtered = filter === 'all' ? CARDS : CARDS.filter(c => c.type === filter)

  function handleCardClick(card: Card) {
    setToast({ msg: `${card.name} — PWR:${card.power} / ${card.mechanic}`, type: card.type })
  }

  return (
    <>
      {/* Header */}
      <div style={{
        padding: '1.5rem',
        borderBottom: '0.5px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        flexWrap: 'wrap',
      }}>
        <div style={{ fontFamily: 'var(--display)', fontSize: '32px', letterSpacing: '0.05em' }}>
          CARD DECK
        </div>
        <span style={{
          fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--muted)',
          letterSpacing: '0.15em', marginTop: '4px',
        }}>
          {filtered.length} cards
        </span>

        <div style={{ display: 'flex', gap: '6px', marginLeft: 'auto', flexWrap: 'wrap' }}>
          {FILTERS.map(f => {
            const isActive = filter === f.id
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                style={{
                  fontFamily: 'var(--mono)',
                  fontSize: '9px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  padding: '5px 12px',
                  borderRadius: '4px',
                  border: '0.5px solid var(--border)',
                  background: 'transparent',
                  color: 'var(--muted)',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  ...(isActive ? ACTIVE_STYLES[f.id] : {}),
                }}
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Grid */}
      <div style={{
        padding: '1.5rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '12px',
      }}>
        {filtered.map(card => (
          <GameCard key={card.id} card={card} onClick={handleCardClick} />
        ))}
      </div>

      <Toast
        message={toast.msg}
        type={toast.type}
        onDone={() => setToast({ msg: '', type: null })}
      />
    </>
  )
}
