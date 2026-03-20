import { Card, RARITY_SUPPLY_LABEL } from '@/lib/gameData'

interface GameCardProps {
  card: Card
  onClick?: (card: Card) => void
  compact?: boolean
}

const TYPE_COLORS: Record<string, string> = {
  btc:    'var(--btc)',
  gold:   'var(--gold)',
  event:  'var(--event)',
  hybrid: 'var(--hybrid)',
}
const TYPE_DIM: Record<string, string> = {
  btc:    'var(--btc-dim)',
  gold:   'var(--gold-dim)',
  event:  'var(--event-dim)',
  hybrid: 'var(--hybrid-dim)',
}
const TYPE_BORDER: Record<string, string> = {
  btc:    'var(--btc-border)',
  gold:   'var(--gold-border)',
  event:  'var(--event-border)',
  hybrid: 'var(--hybrid-border)',
}

export default function GameCard({ card, onClick, compact }: GameCardProps) {
  const color = TYPE_COLORS[card.type]
  const dim   = TYPE_DIM[card.type]
  const bdr   = TYPE_BORDER[card.type]

  return (
    <div
      onClick={() => onClick?.(card)}
      style={{
        borderRadius: '10px',
        border: '0.5px solid var(--border)',
        background: 'var(--surface)',
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.2s, border-color 0.2s',
        position: 'relative',
      }}
      onMouseEnter={e => {
        if (!onClick) return
        ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(-3px)'
        ;(e.currentTarget as HTMLDivElement).style.borderColor = bdr
      }}
      onMouseLeave={e => {
        ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
        ;(e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'
      }}
    >
      {/* Faction bar */}
      <div style={{
        height: '3px',
        background: `linear-gradient(90deg, ${color}, transparent)`,
      }} />

      {/* Header */}
      <div style={{ padding: '12px 14px 8px', position: 'relative' }}>
        {/* Rarity badge */}
        <div style={{
          position: 'absolute', top: '10px', right: '10px',
          width: '20px', height: '20px', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '8px', fontFamily: 'var(--mono)',
          background: dim, color, border: `0.5px solid ${bdr}`,
        }}>
          {RARITY_SUPPLY_LABEL[card.rarity]}
        </div>

        <div style={{
          fontFamily: 'var(--mono)', fontSize: '8px', letterSpacing: '0.3em',
          textTransform: 'uppercase', color, marginBottom: '5px',
        }}>
          {card.type.toUpperCase()} / {card.rarity}
        </div>
        <div style={{ fontSize: '15px', fontWeight: 500, lineHeight: 1.2, marginBottom: '3px' }}>
          {card.name}
        </div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '8px', color: 'var(--muted)', letterSpacing: '0.15em' }}>
          {card.id}
        </div>
      </div>

      {/* Body */}
      {!compact && (
        <div style={{ padding: '0 14px 10px' }}>
          <div style={{ fontSize: '12px', color: 'var(--muted)', lineHeight: 1.55, marginBottom: '10px' }}>
            {card.effect}
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '9px', padding: '3px 7px', borderRadius: '3px', letterSpacing: '0.1em', background: 'rgba(96,165,250,0.1)', color: 'var(--blue)', border: '0.5px solid rgba(96,165,250,0.25)' }}>
              PWR {card.power}
            </span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '9px', padding: '3px 7px', borderRadius: '3px', letterSpacing: '0.1em', background: 'rgba(255,255,255,0.05)', color: 'var(--muted)', border: '0.5px solid var(--border)' }}>
              COST {card.cost}
            </span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '9px', padding: '3px 7px', borderRadius: '3px', letterSpacing: '0.1em', background: 'rgba(255,255,255,0.05)', color: 'var(--muted)', border: '0.5px solid var(--border)' }}>
              {card.mechanic}
            </span>
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        padding: '7px 14px',
        borderTop: '0.5px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span style={{ fontFamily: 'var(--mono)', fontSize: '8px', color: 'var(--muted)', letterSpacing: '0.15em' }}>
          {card.cycles.join(' / ')}
        </span>
        <span style={{ fontFamily: 'var(--mono)', fontSize: '8px', color: 'var(--muted)' }}>
          Supply: {card.supply.toLocaleString()}
        </span>
      </div>
    </div>
  )
}
