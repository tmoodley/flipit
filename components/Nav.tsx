'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CARDS } from '@/lib/gameData'

export default function Nav() {
  const pathname = usePathname()

  const tabs = [
    { href: '/deck',   label: 'Card Deck',    badge: String(CARDS.length) },
    { href: '/engine', label: 'Turn Engine',  badge: null },
    { href: '/nft',    label: 'NFT Metadata', badge: null },
  ]

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.5rem',
      height: '52px',
      borderBottom: '0.5px solid var(--border)',
      position: 'sticky',
      top: 0,
      background: 'rgba(8,8,8,0.95)',
      backdropFilter: 'blur(8px)',
      zIndex: 100,
    }}>
      <Link href="/deck" style={{
        fontFamily: 'var(--display)',
        fontSize: '22px',
        letterSpacing: '0.08em',
        background: 'linear-gradient(135deg, var(--btc), var(--gold))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        textDecoration: 'none',
      }}>
        CYBER WARS
      </Link>

      <div style={{ display: 'flex' }}>
        {tabs.map(tab => {
          const active = pathname === tab.href || (pathname === '/' && tab.href === '/deck')
          return (
            <Link
              key={tab.href}
              href={tab.href}
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '10px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '0 16px',
                height: '52px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: active ? 'var(--text)' : 'var(--muted)',
                borderBottom: active ? '2px solid var(--btc)' : '2px solid transparent',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              {tab.label}
              {tab.badge && (
                <span style={{
                  background: 'var(--btc-dim)',
                  color: 'var(--btc)',
                  border: '0.5px solid var(--btc-border)',
                  fontSize: '9px',
                  padding: '1px 5px',
                  borderRadius: '3px',
                }}>
                  {tab.badge}
                </span>
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
