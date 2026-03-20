'use client'
import { useState, useCallback } from 'react'
import { CARDS, Card, CardType } from '@/lib/gameData'
import { GameState, initialGameState, endTurn, flipToBTC, flipToGold, setAlloc, playCard } from '@/lib/gameState'
import Toast from '@/components/Toast'

export default function EnginePage() {
  const [gs, setGs] = useState<GameState>(initialGameState)
  const [toast, setToast] = useState<{ msg: string; type: CardType | null }>({ msg: '', type: null })

  const showToast = (msg: string, type: CardType | null) => setToast({ msg, type })

  const total = gs.btc + gs.gold + gs.rwa
  const btcPct = total > 0 ? Math.round(gs.btc / total * 100) : 0
  const goldPct = total > 0 ? Math.round(gs.gold / total * 100) : 0

  const cycleColors: Record<string, string> = {
    bull: 'var(--btc)', bear: 'var(--red)', shock: 'var(--gold)', neutral: 'var(--blue)',
  }

  function handleEndTurn() {
    const next = endTurn(gs)
    setGs(next)
    showToast('Turn ended — ' + next.cycle.name, next.cycle.id === 'bull' ? 'btc' : next.cycle.id === 'shock' ? 'gold' : 'event')
  }

  function handleFlipBTC() {
    setGs(flipToBTC(gs))
    showToast('Flipped to full Bitcoin position', 'btc')
  }

  function handleFlipGold() {
    setGs(flipToGold(gs))
    showToast('Flipped to full Gold position', 'gold')
  }

  function handleAlloc(v: number) {
    setGs(setAlloc(gs, v))
  }

  function handlePlayCard(card: Card) {
    setGs(playCard(gs, card.id))
    showToast('Played: ' + card.name + ' — ' + card.yield, card.type as CardType)
  }

  const sliderBg = `linear-gradient(90deg, var(--btc) 0%, var(--btc) ${gs.alloc}%, rgba(255,255,255,0.08) ${gs.alloc}%, rgba(212,175,55,0.4) 100%)`

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', minHeight: 'calc(100vh - 52px)' }}>

      {/* MAIN BOARD */}
      <div style={{ padding: '1.5rem', borderRight: '0.5px solid var(--border)', overflowY: 'auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ fontFamily: 'var(--display)', fontSize: '40px', letterSpacing: '0.05em', lineHeight: 1 }}>
              Round {gs.round}
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--muted)', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '2px' }}>
              Phase: {gs.phase}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.15em' }}>TOTAL PORTFOLIO</div>
            <div style={{ fontFamily: 'var(--display)', fontSize: '32px', letterSpacing: '0.05em' }}>{total.toLocaleString()}</div>
          </div>
        </div>

        {/* Cycle display */}
        <div style={{
          textAlign: 'center', padding: '1.25rem',
          border: '0.5px solid var(--border)', borderRadius: '10px',
          background: 'var(--surface)', marginBottom: '1.25rem',
        }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '6px' }}>
            Current Cycle
          </div>
          <div style={{ fontFamily: 'var(--display)', fontSize: '36px', letterSpacing: '0.08em', color: cycleColors[gs.cycle.id] || 'var(--text)' }}>
            {gs.cycle.name}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px', fontFamily: 'var(--mono)' }}>
            {gs.cycle.desc}
          </div>
        </div>

        {/* Positions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '1.25rem' }}>
          {[
            { label: 'Bitcoin Position', value: gs.btc, change: gs.btcChange, color: 'var(--btc)' },
            { label: 'Gold Position',    value: gs.gold, change: gs.goldChange, color: 'var(--gold)' },
          ].map(pos => (
            <div key={pos.label} style={{ padding: '14px', borderRadius: '8px', border: '0.5px solid var(--border)', background: 'var(--surface)' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: pos.color, marginBottom: '6px' }}>
                {pos.label}
              </div>
              <div style={{ fontFamily: 'var(--display)', fontSize: '28px', letterSpacing: '0.03em', lineHeight: 1, color: pos.color, marginBottom: '4px' }}>
                {pos.value.toLocaleString()}
              </div>
              <div style={{
                fontFamily: 'var(--mono)', fontSize: '10px',
                color: pos.change > 0 ? 'var(--green)' : pos.change < 0 ? 'var(--red)' : 'var(--muted)',
              }}>
                {pos.change !== 0 ? (pos.change > 0 ? '+' : '') + pos.change.toLocaleString() + ' this round' : 'awaiting turn end'}
              </div>
            </div>
          ))}
        </div>

        {/* Allocation */}
        <div style={{ marginBottom: '1.25rem', padding: '16px', border: '0.5px solid var(--border)', borderRadius: '10px', background: 'var(--surface)' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '12px' }}>
            Allocation — drag to rebalance
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--btc)' }}>BTC {gs.alloc}%</span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--gold)' }}>Gold {100 - gs.alloc}%</span>
          </div>
          <input
            type="range"
            className="alloc-slider"
            min={0} max={100} step={5}
            value={gs.alloc}
            onChange={e => handleAlloc(Number(e.target.value))}
            style={{ background: sliderBg }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '12px' }}>
            <button onClick={handleFlipBTC} style={{
              padding: '10px', borderRadius: '8px',
              border: '0.5px solid var(--btc-border)', background: 'var(--btc-dim)',
              color: 'var(--btc)', fontFamily: 'var(--mono)', fontSize: '10px',
              letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer',
            }}>
              Flip to BTC
            </button>
            <button onClick={handleFlipGold} style={{
              padding: '10px', borderRadius: '8px',
              border: '0.5px solid var(--gold-border)', background: 'var(--gold-dim)',
              color: 'var(--gold)', fontFamily: 'var(--mono)', fontSize: '10px',
              letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer',
            }}>
              Flip to Gold
            </button>
          </div>
          <button onClick={handleEndTurn} style={{
            width: '100%', marginTop: '8px', padding: '12px', borderRadius: '8px',
            border: '0.5px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)',
            color: 'var(--text)', fontFamily: 'var(--mono)', fontSize: '11px',
            letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer',
          }}>
            End Turn →
          </button>
        </div>

        {/* Hand */}
        <div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '10px' }}>
            Hand — click to play
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {gs.hand.slice(0, 6).map(card => {
              const color = { btc: 'var(--btc)', gold: 'var(--gold)', event: 'var(--event)', hybrid: 'var(--hybrid)' }[card.type]
              const dim   = { btc: 'var(--btc-dim)', gold: 'var(--gold-dim)', event: 'var(--event-dim)', hybrid: 'var(--hybrid-dim)' }[card.type]
              const bdr   = { btc: 'var(--btc-border)', gold: 'var(--gold-border)', event: 'var(--event-border)', hybrid: 'var(--hybrid-border)' }[card.type]
              return (
                <button
                  key={card.id}
                  onClick={() => handlePlayCard(card)}
                  style={{
                    padding: '8px 12px', borderRadius: '6px',
                    border: `0.5px solid ${bdr}`, background: dim,
                    cursor: 'pointer', transition: 'transform 0.15s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
                >
                  <div style={{ fontSize: '11px', fontWeight: 500, marginBottom: '2px', color: 'var(--text)' }}>{card.name}</div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--muted)' }}>Cost: {card.cost} | {card.mechanic}</div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* SIDEBAR */}
      <div style={{ padding: '1.25rem', overflowY: 'auto', maxHeight: 'calc(100vh - 52px)' }}>

        {/* Portfolio */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '10px', paddingBottom: '6px', borderBottom: '0.5px solid var(--border)' }}>
            Portfolio Breakdown
          </div>
          {[
            { label: 'Bitcoin', value: gs.btc, color: 'var(--btc)' },
            { label: 'Gold',    value: gs.gold, color: 'var(--gold)' },
            { label: 'RWAs',    value: gs.rwa, color: 'var(--muted)' },
          ].map(p => (
            <div key={p.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '12px' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--muted)' }}>{p.label}</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: p.color }}>{p.value.toLocaleString()}</span>
            </div>
          ))}
          <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden', display: 'flex', marginTop: '8px' }}>
            <div style={{ width: `${btcPct}%`, background: 'var(--btc)', transition: 'width 0.4s' }} />
            <div style={{ width: `${goldPct}%`, background: 'var(--gold)', transition: 'width 0.4s' }} />
          </div>
        </div>

        {/* Territories */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '10px', paddingBottom: '6px', borderBottom: '0.5px solid var(--border)' }}>
            Territory Control
          </div>
          {[
            { name: 'El Salvador', ctrl: 'BTC 90%',  color: 'var(--btc)' },
            { name: 'USA',         ctrl: 'Contested', color: 'var(--event)' },
            { name: 'Zambia',      ctrl: 'Gold 80%', color: 'var(--gold)' },
            { name: 'South Africa',ctrl: 'Gold 65%', color: 'var(--gold)' },
            { name: 'China',       ctrl: 'BTC 85%',  color: 'var(--btc)' },
          ].map(t => (
            <div key={t.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '0.5px solid var(--border)', fontSize: '11px' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--muted)' }}>{t.name}</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: t.color }}>{t.ctrl}</span>
            </div>
          ))}
        </div>

        {/* Game Log */}
        <div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '10px', paddingBottom: '6px', borderBottom: '0.5px solid var(--border)' }}>
            Game Log
          </div>
          {gs.log.map((entry, i) => (
            <div key={i} style={{ fontFamily: 'var(--mono)', fontSize: '10px', padding: '6px 0', borderBottom: '0.5px solid var(--border)', lineHeight: 1.5, color: 'var(--muted)' }}>
              {entry}
            </div>
          ))}
        </div>
      </div>

      <Toast message={toast.msg} type={toast.type} onDone={() => setToast({ msg: '', type: null })} />
    </div>
  )
}
