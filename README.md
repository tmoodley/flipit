# CYBER WARS — Next.js Application

**Bitcoin vs Gold** strategy card game prototype built with Next.js 14 App Router + TypeScript.

## Stack

- **Next.js 14** — App Router
- **TypeScript** — full type safety across game state and card data
- **CSS Variables** — global design tokens, zero Tailwind dependency
- **Google Fonts** — Bebas Neue (display), Space Mono (mono), DM Sans (body)

## Project Structure

```
cyber-wars/
├── app/
│   ├── layout.tsx          # Root layout + Nav
│   ├── page.tsx            # Redirect → /deck
│   ├── globals.css         # Design tokens + global styles
│   ├── deck/
│   │   └── page.tsx        # Card deck browser (24 cards, filter by faction)
│   ├── engine/
│   │   └── page.tsx        # Turn engine (live game loop)
│   └── nft/
│       └── page.tsx        # NFT metadata viewer + JSON export
├── components/
│   ├── Nav.tsx             # Sticky nav with active route highlighting
│   ├── GameCard.tsx        # Reusable card component
│   └── Toast.tsx           # Notification component
└── lib/
    ├── gameData.ts         # All 24 cards, 4 cycle types, types/interfaces
    └── gameState.ts        # Pure game state functions (endTurn, flip, alloc, playCard)
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Routes

| Route | Description |
|-------|-------------|
| `/deck` | Browse all 24 cards. Filter by Bitcoin / Gold / Event / Hybrid faction. |
| `/engine` | Live turn engine. Adjust allocation, flip positions, play cards, end turns. |
| `/nft` | ERC-721 metadata viewer. Select any card, inspect on-chain attributes, export JSON. |

## Game Design

### Factions
- **Bitcoin (BTC)** — Velocity Network. Fast, volatile, asymmetric upside.
- **Gold** — Reserve Order. Patient, sovereign, generational wealth.
- **Event** — Market shocks that affect all players.
- **Hybrid** — Advanced strategies: Hedge Protocol, AuBTC, NodeBoss, NdeipiCoin Bridge.

### Core Mechanic — Flip It
Each round is a Market Cycle (Bull / Bear / Crisis / Accumulation). Players allocate capital between BTC and Gold, play cards from their hand, and end turns. Portfolio compounds or contracts based on cycle + allocation.

### Card Rarity + Supply (Bitcoin-native architecture)
| Rarity | Supply | Floor (ETH) |
|--------|--------|-------------|
| Mythic | 7 | 0.01 |
| Legendary | 21 | 0.08 |
| Epic | 50 | 0.40 |
| Rare | 100 | 0.90 |
| Uncommon | 150–200 | 1.50 |
| Common | 300–500 | 3.20 |

Supply caps mirror Bitcoin's architecture intentionally — 7 Mythics, 21 Legendaries.

## Next Steps

- [ ] Multiplayer game state (WebSockets or Supabase Realtime)
- [ ] Card art generation layer (DALL-E / Midjourney API)
- [ ] DAO governance module (faction voting)
- [ ] Wallet connection (wagmi + RainbowKit)
- [ ] On-chain minting (Polygon ERC-721 deployment)
- [ ] Territory map (SVG interactive world map)
