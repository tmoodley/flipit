import { Card, Cycle, CARDS, CYCLES } from './gameData'

export interface GameState {
  round: number
  phase: string
  btc: number
  gold: number
  rwa: number
  alloc: number
  cycle: Cycle
  log: string[]
  hand: Card[]
  btcChange: number
  goldChange: number
}

export const initialGameState = (): GameState => ({
  round: 1,
  phase: 'Cycle Reveal',
  btc: 5000,
  gold: 5000,
  rwa: 0,
  alloc: 50,
  cycle: CYCLES[0],
  log: ['R0 — Game initialized. Capital: 10,000 units.'],
  hand: [CARDS[0], CARDS[8], CARDS[20], CARDS[17]],
  btcChange: 0,
  goldChange: 0,
})

export function endTurn(state: GameState): GameState {
  const { cycle, btc, gold, rwa, round, log } = state
  const newBtc = Math.round(btc * cycle.effect.btc)
  const newGold = Math.round(gold * cycle.effect.gold)
  const newRwa = rwa + Math.round((newBtc + newGold) * 0.005)
  const btcChange = newBtc - btc
  const goldChange = newGold - gold
  const total = newBtc + newGold + newRwa
  const nextCycle = CYCLES[Math.floor(Math.random() * CYCLES.length)]
  const newCard = CARDS[Math.floor(Math.random() * CARDS.length)]
  const newHand = state.hand.find(c => c.id === newCard.id)
    ? state.hand
    : [...state.hand, newCard].slice(-6)
  const entry = `R${round} — ${cycle.name}: BTC ${btcChange >= 0 ? '+' : ''}${btcChange.toLocaleString()} | Gold ${goldChange >= 0 ? '+' : ''}${goldChange.toLocaleString()} | Total: ${total.toLocaleString()}`
  return {
    ...state,
    round: round + 1,
    phase: 'Cycle Reveal',
    btc: newBtc,
    gold: newGold,
    rwa: newRwa,
    btcChange,
    goldChange,
    cycle: nextCycle,
    log: [entry, ...log].slice(0, 12),
    hand: newHand,
  }
}

export function flipToBTC(state: GameState): GameState {
  const total = state.btc + state.gold
  return { ...state, btc: total, gold: 0, alloc: 100, btcChange: 0, goldChange: 0 }
}

export function flipToGold(state: GameState): GameState {
  const total = state.btc + state.gold
  return { ...state, gold: total, btc: 0, alloc: 0, btcChange: 0, goldChange: 0 }
}

export function setAlloc(state: GameState, pct: number): GameState {
  const total = state.btc + state.gold
  return {
    ...state,
    alloc: pct,
    btc: Math.round(total * pct / 100),
    gold: Math.round(total * (100 - pct) / 100),
    btcChange: 0,
    goldChange: 0,
  }
}

export function playCard(state: GameState, cardId: string): GameState {
  const card = state.hand.find(c => c.id === cardId)
  if (!card) return state
  const hand = state.hand.filter(c => c.id !== cardId)
  let { btc, gold } = state
  if (card.type === 'btc') { btc = Math.round(btc * 1.1) }
  else if (card.type === 'gold') { gold = Math.round(gold * 1.08) }
  else if (card.type === 'event') {
    if (state.alloc > 70) { btc = Math.round(btc * 0.7) }
    else if (state.alloc < 30) { gold = Math.round(gold * 1.15) }
  } else {
    btc = Math.round(btc * 1.05)
    gold = Math.round(gold * 1.05)
  }
  const logEntry = `R${state.round} — Played ${card.name}: ${card.yield}`
  return { ...state, btc, gold, hand, btcChange: 0, goldChange: 0, log: [logEntry, ...state.log].slice(0, 12) }
}
