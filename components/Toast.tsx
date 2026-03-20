'use client'
import { useEffect, useState } from 'react'

interface ToastProps {
  message: string
  type: 'btc' | 'gold' | 'event' | 'hybrid' | null
  onDone: () => void
}

export default function Toast({ message, type, onDone }: ToastProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!message) return
    setVisible(true)
    const t = setTimeout(() => { setVisible(false); setTimeout(onDone, 300) }, 2400)
    return () => clearTimeout(t)
  }, [message, onDone])

  const colors: Record<string, string> = {
    btc:    'var(--btc-border)',
    gold:   'var(--gold-border)',
    event:  'var(--event-border)',
    hybrid: 'var(--hybrid-border)',
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      background: 'var(--surface2)',
      border: `0.5px solid ${type ? colors[type] : 'var(--border)'}`,
      borderRadius: '8px',
      padding: '10px 16px',
      fontFamily: 'var(--mono)',
      fontSize: '11px',
      letterSpacing: '0.1em',
      zIndex: 999,
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(8px)',
      transition: 'all 0.25s',
      pointerEvents: 'none',
      color: type ? colors[type].replace('border','').replace('var(--','var(--').replace(')',')') : 'var(--text)',
      maxWidth: '320px',
    }}>
      {message}
    </div>
  )
}
