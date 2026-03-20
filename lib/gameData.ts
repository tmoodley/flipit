export type CardType = 'btc' | 'gold' | 'event' | 'hybrid'
export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic'
export type CycleId = 'bull' | 'bear' | 'shock' | 'neutral'

export interface Card {
  id: string
  type: CardType
  name: string
  rarity: Rarity
  effect: string
  power: number
  cost: number
  cycles: CycleId[]
  territory: string
  mechanic: string
  yield: string
  trigger: string
  supply: number
}

export interface Cycle {
  id: CycleId
  name: string
  desc: string
  effect: { btc: number; gold: number }
  color: string
}

export const CARDS: Card[] = [
  // BTC
  { id:'CW-001', type:'btc', name:'Halving Event', rarity:'Legendary', effect:'Supply shock triggered. All BTC positions gain +40% this cycle. Mining rewards halved next round.', power:9, cost:5, cycles:['bull'], territory:'Global', mechanic:'Supply Shock', yield:'+40% BTC', trigger:'Auto', supply:21 },
  { id:'CW-002', type:'btc', name:'ETF Approval', rarity:'Rare', effect:'Institutional capital floods in. BTC positions gain +30% instantly. Draws one extra card.', power:8, cost:4, cycles:['bull','neutral'], territory:'USA', mechanic:'Capital Inflow', yield:'+30% BTC', trigger:'Instant', supply:100 },
  { id:'CW-003', type:'btc', name:'Mining Expansion', rarity:'Common', effect:'Deploy UTMD nodes in target territory. BTC production +20% for 3 rounds. Costs 1 energy.', power:6, cost:3, cycles:['bull','neutral','bear'], territory:'Any', mechanic:'Production', yield:'+20% rate', trigger:'Targeted', supply:500 },
  { id:'CW-004', type:'btc', name:'Lightning Strike', rarity:'Rare', effect:'Flash Liquidity activated. Move all BTC capital to any region instantly. Bypasses network fees.', power:7, cost:3, cycles:['bull','neutral'], territory:'Any', mechanic:'Mobility', yield:'Free move', trigger:'Instant', supply:150 },
  { id:'CW-005', type:'btc', name:'Whale Accumulation', rarity:'Epic', effect:'A sovereign buyer enters. BTC price floor set at current value for 2 rounds. Bear cycle resistance +50%.', power:8, cost:5, cycles:['neutral','bear'], territory:'Global', mechanic:'Floor Defense', yield:'Floor lock', trigger:'Passive', supply:50 },
  { id:'CW-006', type:'btc', name:'Hash War', rarity:'Common', effect:'Attack rival mining node. Reduce their BTC production by 30% this round. Costs 2 energy.', power:5, cost:2, cycles:['bull','neutral','bear'], territory:'Rival node', mechanic:'Attack', yield:'-30% rival', trigger:'Targeted', supply:400 },
  { id:'CW-007', type:'btc', name:'Layer 2 Deploy', rarity:'Uncommon', effect:'Activate payment rail. Reduce all transaction costs to zero. +10% capital efficiency per round.', power:6, cost:3, cycles:['bull','neutral'], territory:'Any', mechanic:'Infrastructure', yield:'+10% efficiency', trigger:'Passive', supply:200 },
  { id:'CW-008', type:'btc', name:'Genesis Block', rarity:'Mythic', effect:'Rare event. Reset BTC market cycle. Redraw market deck. All BTC positions protected for 1 full round.', power:10, cost:8, cycles:['bear'], territory:'Global', mechanic:'Cycle Reset', yield:'Full shield', trigger:'Special', supply:7 },
  // GOLD
  { id:'CW-009', type:'gold', name:'Central Bank Buying', rarity:'Rare', effect:'Global reserve demand spikes. Gold positions +20% stability. Immune to next Crash event.', power:7, cost:3, cycles:['bear','shock','neutral'], territory:'Global', mechanic:'Stability', yield:'+20% floor', trigger:'Passive', supply:100 },
  { id:'CW-010', type:'gold', name:'Resource Discovery', rarity:'Epic', effect:'New reserves found in your territory. Expand yield-generating assets. +15% Gold production for 4 rounds.', power:8, cost:4, cycles:['bull','neutral','bear'], territory:'Owned', mechanic:'Production', yield:'+15% rate', trigger:'Territory', supply:50 },
  { id:'CW-011', type:'gold', name:'Refinery Upgrade', rarity:'Common', effect:'Install processing infrastructure. Gold yield +25% from owned territories. Requires 1 infrastructure token.', power:6, cost:3, cycles:['neutral','bear'], territory:'Owned', mechanic:'Upgrade', yield:'+25% yield', trigger:'Targeted', supply:300 },
  { id:'CW-012', type:'gold', name:'Reserve Shield', rarity:'Uncommon', effect:'Absorb next attack. Reduce incoming damage by 60%. Maintained as passive defense while Gold > 40% portfolio.', power:7, cost:2, cycles:['bull','neutral','bear','shock'], territory:'Global', mechanic:'Defense', yield:'-60% damage', trigger:'Passive', supply:200 },
  { id:'CW-013', type:'gold', name:'Sovereign Vault', rarity:'Legendary', effect:'Establish off-grid storage. Gold cannot be seized, taxed, or targeted for 3 rounds. Territorial anchor.', power:9, cost:5, cycles:['bear','shock'], territory:'Owned', mechanic:'Immunity', yield:'Full immunity', trigger:'Anchor', supply:21 },
  { id:'CW-014', type:'gold', name:'Yield Stream', rarity:'Common', effect:'Activate RWA income. Earn 2% of Gold position as passive income each round. Stacks with other yield cards.', power:5, cost:2, cycles:['bull','neutral','bear'], territory:'Any', mechanic:'Passive Income', yield:'+2% / round', trigger:'Passive', supply:500 },
  { id:'CW-015', type:'gold', name:'Copper Link', rarity:'Uncommon', effect:'Activate dual-commodity bonus. Connect gold + copper territories. +10% yield from both assets. Zambia-specific.', power:6, cost:3, cycles:['neutral','bull'], territory:'Zambia', mechanic:'Combo', yield:'+10% dual', trigger:'Territory', supply:150 },
  { id:'CW-016', type:'gold', name:'Afro Gold Dollar', rarity:'Epic', effect:'Mint synthetic stable asset. 1:1 gold backing. Deploy as currency in up to 3 African territories. Ignores fiat events.', power:8, cost:5, cycles:['bull','neutral','bear','shock'], territory:'Africa', mechanic:'Currency', yield:'Fiat bypass', trigger:'Deploy', supply:50 },
  // EVENTS
  { id:'CW-017', type:'event', name:'Market Crash', rarity:'Rare', effect:'Black swan event. All unhedged BTC positions lose 50%. Gold holders gain +10%. Flip Protocol activates.', power:9, cost:0, cycles:['bear'], territory:'Global', mechanic:'Systemic', yield:'BTC -50%', trigger:'Auto', supply:100 },
  { id:'CW-018', type:'event', name:'Energy Crisis', rarity:'Uncommon', effect:'Grid failure. All mining operations halted for 2 rounds. UTMD nodes require emergency fuel reserve.', power:7, cost:0, cycles:['bear','shock'], territory:'Global', mechanic:'Infrastructure', yield:'Mining halt', trigger:'Auto', supply:150 },
  { id:'CW-019', type:'event', name:'Regulatory Crackdown', rarity:'Common', effect:'Government intervention. BTC trading restricted in one territory. Capital moves to Gold and RWAs.', power:5, cost:0, cycles:['neutral','bear'], territory:'Random', mechanic:'Political', yield:'Territory lock', trigger:'Auto', supply:300 },
  { id:'CW-020', type:'event', name:'Currency Collapse', rarity:'Epic', effect:'Fiat reserve wiped. BTC spikes +60%, Gold +20%. Unhedged fiat players lose 80% of liquid capital.', power:9, cost:0, cycles:['shock'], territory:'Global', mechanic:'Systemic', yield:'BTC+60/Gold+20', trigger:'Auto', supply:50 },
  // HYBRID
  { id:'CW-021', type:'hybrid', name:'Hedge Protocol', rarity:'Rare', effect:'Advanced position: Hold BTC + Gold simultaneously. Reduce downside 30% while retaining 70% of upside. Costs 1 each round.', power:8, cost:4, cycles:['bull','neutral','bear','shock'], territory:'Any', mechanic:'Hybrid Position', yield:'-30% risk', trigger:'Passive', supply:100 },
  { id:'CW-022', type:'hybrid', name:'AuBTC Strategy', rarity:'Epic', effect:'Gold-backed BTC position. Survive crashes (Gold floor) + capture rallies (BTC upside). The optimal endgame position.', power:9, cost:6, cycles:['bull','neutral','bear','shock'], territory:'Any', mechanic:'Synthetic', yield:'Full coverage', trigger:'Passive', supply:50 },
  { id:'CW-023', type:'hybrid', name:'NodeBoss Deploy', rarity:'Legendary', effect:'Activate GPU compute cluster. Generates both BTC mining rewards AND AI compute income. +12% across all assets.', power:9, cost:7, cycles:['bull','neutral'], territory:'Zambia/SA', mechanic:'Infrastructure', yield:'+12% all assets', trigger:'Node', supply:21 },
  { id:'CW-024', type:'hybrid', name:'NdeipiCoin Bridge', rarity:'Mythic', effect:'Settlement layer activated. Connect all asset classes on single rail. Cross-faction transactions: zero fees, instant settlement.', power:10, cost:8, cycles:['bull','neutral','bear','shock'], territory:'Global', mechanic:'Settlement', yield:'Zero fees', trigger:'Global', supply:7 },
]

export const CYCLES: Cycle[] = [
  { id:'bull',    name:'BULL RUN',      desc:'BTC x2 | Gold stable | Energy demand +', effect:{ btc:2.0, gold:1.0 }, color:'#F7931A' },
  { id:'bear',    name:'BEAR MARKET',   desc:'BTC -50% | Gold stable | Mining slows',  effect:{ btc:0.5, gold:1.0 }, color:'#f87171' },
  { id:'shock',   name:'CRISIS EVENT',  desc:'BTC -30% | Gold +20% | RWAs +yield',    effect:{ btc:0.7, gold:1.2 }, color:'#D4AF37' },
  { id:'neutral', name:'ACCUMULATION',  desc:'BTC +10% | Gold +5% | Stable',          effect:{ btc:1.1, gold:1.05}, color:'#60a5fa' },
]

export const RARITY_SUPPLY_LABEL: Record<Rarity, string> = {
  Mythic:    'M',
  Legendary: 'L',
  Epic:      'E',
  Rare:      'R',
  Uncommon:  'U',
  Common:    'C',
}

export const RARITY_FLOOR: Record<Rarity, string> = {
  Mythic:    '0.01',
  Legendary: '0.08',
  Epic:      '0.4',
  Rare:      '0.9',
  Uncommon:  '1.5',
  Common:    '3.2',
}
