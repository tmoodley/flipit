'use client'
import { useState } from 'react'
import { CARDS, Card, RARITY_FLOOR, CardType } from '@/lib/gameData'
import Toast from '@/components/Toast'

const BGS: Record<string, string> = {
  btc:    `<circle cx="150" cy="150" r="120" fill="none" stroke="#F7931A" stroke-width="0.5" opacity="0.4"/><circle cx="150" cy="150" r="90" fill="none" stroke="#F7931A" stroke-width="0.5" opacity="0.3"/><circle cx="150" cy="150" r="60" fill="none" stroke="#F7931A" stroke-width="0.5" opacity="0.2"/>`,
  gold:   `<polygon points="150,30 270,210 30,210" fill="none" stroke="#D4AF37" stroke-width="0.5" opacity="0.4"/><polygon points="150,60 240,195 60,195" fill="none" stroke="#D4AF37" stroke-width="0.5" opacity="0.3"/>`,
  event:  `<line x1="30" y1="150" x2="270" y2="150" stroke="#8B8B99" stroke-width="0.5" opacity="0.3"/><line x1="150" y1="30" x2="150" y2="270" stroke="#8B8B99" stroke-width="0.5" opacity="0.3"/><circle cx="150" cy="150" r="80" fill="none" stroke="#8B8B99" stroke-width="0.5" opacity="0.2"/>`,
  hybrid: `<circle cx="150" cy="150" r="100" fill="none" stroke="#B06AC4" stroke-width="0.5" opacity="0.3"/><polygon points="150,50 250,200 50,200" fill="none" stroke="#D4AF37" stroke-width="0.5" opacity="0.2"/>`,
}

const GLYPHS: Record<string, string> = { btc: 'BTC', gold: 'AU', event: 'EVT', hybrid: 'HYB' }

const TYPE_COLOR: Record<string, string> = {
  btc: '#F7931A', gold: '#D4AF37', event: '#8B8B99', hybrid: '#B06AC4',
}

function buildNFTJson(card: Card) {
  return {
    name: card.name,
    description: card.effect,
    image: `ipfs://QmCyberWars/${card.id}/image.png`,
    external_url: `https://cyberwars.game/cards/${card.id}`,
    attributes: [
      { trait_type: 'Faction',    value: card.type.toUpperCase() },
      { trait_type: 'Rarity',     value: card.rarity },
      { trait_type: 'Power',      value: card.power,   display_type: 'number' },
      { trait_type: 'Mana Cost',  value: card.cost,    display_type: 'number' },
      { trait_type: 'Mechanic',   value: card.mechanic },
      { trait_type: 'Territory',  value: card.territory },
      { trait_type: 'Supply',     value: card.supply,  display_type: 'number' },
      { trait_type: 'Blockchain', value: 'Polygon' },
      { trait_type: 'Contract',   value: '0x43A7c4D18a39fBbE1F2cC99ab9e8c9B2' },
    ],
  }
}

function colorizeJson(json: string): string {
  return json
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"([^"]+)":/g, '<span style="color:#60a5fa">"$1"</span>:')
    .replace(/: "([^"]+)"/g, ': <span style="color:#4ade80">"$1"</span>')
    .replace(/: (\d+)/g, ': <span style="color:#F7931A">$1</span>')
}

export default function NFTPage() {
  const [selected, setSelected] = useState<Card>(CARDS[0])
  const [toast, setToast]       = useState<{ msg: string; type: CardType | null }>({ msg: '', type: null })

  const color = TYPE_COLOR[selected.type]
  const json  = buildNFTJson(selected)
  const jsonStr = JSON.stringify(json, null, 2)

  function handleExport() {
    const blob = new Blob([jsonStr], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${selected.id}_metadata.json`
    a.click()
    setToast({ msg: `Exported: ${selected.id}_metadata.json`, type: 'btc' })
  }

  const attrs = [
    { k: 'token_id',       v: selected.id },
    { k: 'faction',        v: selected.type.toUpperCase() },
    { k: 'card_name',      v: selected.name },
    { k: 'rarity',         v: selected.rarity },
    { k: 'power',          v: `${selected.power}/10` },
    { k: 'mana_cost',      v: String(selected.cost) },
    { k: 'mechanic',       v: selected.mechanic },
    { k: 'territory',      v: selected.territory },
    { k: 'yield_effect',   v: selected.yield },
    { k: 'trigger',        v: selected.trigger },
    { k: 'supply',         v: selected.supply.toLocaleString() },
    { k: 'floor_price_eth',v: RARITY_FLOOR[selected.rarity] },
    { k: 'cycle_active',   v: selected.cycles.join(', ') },
    { k: 'contract',       v: '0x43A7...c9B2' },
    { k: 'blockchain',     v: 'Polygon' },
  ]

  return (
    <div style={{ padding: '1.5rem' }}>

      {/* Page header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <div style={{ fontFamily: 'var(--display)', fontSize: '32px', letterSpacing: '0.05em' }}>NFT METADATA</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--muted)', marginTop: '4px' }}>
            ERC-721 schema &nbsp;·&nbsp; on-chain attributes &nbsp;·&nbsp; provenance layer
          </div>
        </div>
        <button
          onClick={handleExport}
          style={{
            fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '0.15em',
            textTransform: 'uppercase', padding: '8px 16px', borderRadius: '6px',
            border: '0.5px solid var(--border)', background: 'rgba(255,255,255,0.04)',
            color: 'var(--muted)', cursor: 'pointer',
          }}
        >
          Export JSON
        </button>
      </div>

      {/* Thumb grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
        gap: '8px',
        marginBottom: '1.5rem',
      }}>
        {CARDS.slice(0, 12).map(card => {
          const isSelected = selected.id === card.id
          const c = TYPE_COLOR[card.type]
          return (
            <div
              key={card.id}
              onClick={() => setSelected(card)}
              style={{
                padding: '12px',
                border: isSelected ? `0.5px solid ${c}44` : '0.5px solid var(--border)',
                borderRadius: '8px',
                cursor: 'pointer',
                background: isSelected ? `${c}15` : 'var(--surface)',
                transition: 'all 0.15s',
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 500, marginBottom: '3px' }}>{card.name}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--muted)' }}>{card.id} / {card.rarity}</div>
            </div>
          )
        })}
      </div>

      {/* Detail */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>

        {/* Visual */}
        <div style={{
          borderRadius: '12px',
          border: '0.5px solid var(--border)',
          background: 'var(--surface)',
          aspectRatio: '1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <svg
            viewBox="0 0 300 300"
            xmlns="http://www.w3.org/2000/svg"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.12 }}
            dangerouslySetInnerHTML={{ __html: BGS[selected.type] || BGS.btc }}
          />
          <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <div style={{ fontFamily: 'var(--display)', fontSize: '72px', letterSpacing: '0.05em', lineHeight: 1, color }}>
              {GLYPHS[selected.type]}
            </div>
            <div style={{ fontFamily: 'var(--display)', fontSize: '20px', letterSpacing: '0.08em', marginTop: '8px', color: 'var(--text)' }}>
              {selected.name}
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--muted)', marginTop: '6px', letterSpacing: '0.2em' }}>
              {selected.id} &nbsp;·&nbsp; {selected.rarity}
            </div>
          </div>
        </div>

        {/* Right column: attributes + JSON */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

          {/* Attributes table */}
          <div style={{
            borderRadius: '12px', border: '0.5px solid var(--border)',
            background: 'var(--surface)', padding: '1.25rem',
            maxHeight: '260px', overflowY: 'auto',
          }}>
            <div style={{
              fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '0.25em',
              textTransform: 'uppercase', color: 'var(--muted)',
              marginBottom: '12px', paddingBottom: '8px', borderBottom: '0.5px solid var(--border)',
            }}>
              On-chain Attributes
            </div>
            {attrs.map(a => (
              <div key={a.k} style={{
                display: 'flex', justifyContent: 'space-between',
                padding: '5px 0', borderBottom: '0.5px solid rgba(255,255,255,0.04)',
                gap: '12px',
              }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--muted)', flexShrink: 0 }}>{a.k}</span>
                <span style={{
                  fontFamily: 'var(--mono)', fontSize: '10px', textAlign: 'right', wordBreak: 'break-all',
                  color: ['faction','rarity','yield_effect'].includes(a.k) ? color : 'var(--text)',
                }}>{a.v}</span>
              </div>
            ))}
          </div>

          {/* JSON block */}
          <div style={{
            background: 'var(--surface2)', borderRadius: '8px',
            padding: '12px', border: '0.5px solid var(--border)',
            flex: 1, overflow: 'hidden',
          }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '8px' }}>
              Token Metadata (ERC-721)
            </div>
            <pre
              style={{
                fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--muted)',
                lineHeight: 1.7, overflowX: 'auto', whiteSpace: 'pre',
                maxHeight: '240px', overflowY: 'auto',
              }}
              dangerouslySetInnerHTML={{ __html: colorizeJson(jsonStr) }}
            />
          </div>
        </div>
      </div>

      <Toast message={toast.msg} type={toast.type} onDone={() => setToast({ msg: '', type: null })} />
    </div>
  )
}
