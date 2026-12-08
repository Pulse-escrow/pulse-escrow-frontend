# Pulse Escrow: Frontend

**The interface for trustless, milestone-based payments on Stellar.**

Create an escrow, fund it from your Freighter wallet, and watch every milestone move from locked to paid, without handing your money to a middleman. This Next.js app is the human side of the [Pulse Escrow contracts](https://github.com/Pulse-escrow/pulse-escrow-contract).

## Highlights

- **Wallet-native.** Connect with Freighter and sign every action yourself. Keys never leave your wallet.
- **Milestone escrow, end to end.** Create, fund, track and release milestones; the `/pulse` page drives the lean Pulse contract directly.
- **Disputes built in.** Raise a dispute, follow the arbitration timeline, and see arbiter and mediator views.
- **Reputation that travels.** On-chain reputation for clients, freelancers and arbiters, shown on every profile.
- **Explorer.** Search and filter public escrows by status, amount and date.
- **Governance.** Proposals and voting for protocol parameters.
- **Global from day one.** English, Spanish, French, German, Arabic and Chinese, with right-to-left support.
- **Production habits.** Error boundaries, offline banner, service worker, Sentry hooks, accessibility skip links.
- **Tested.** 110+ test files across unit, component and end-to-end (Playwright) suites.

## Pages

| Route | What it does |
|-------|--------------|
| `/` | Landing and overview |
| `/pulse` | Pulse milestone escrow: connect wallet, create and manage agreements |
| `/dashboard` | Your escrows, balances and activity |
| `/escrow/...` | Create and manage a full-featured escrow |
| `/explorer` | Browse public escrows |
| `/arbitrator`, `/mediator` | Dispute resolution workspaces |
| `/governance` | Proposals and votes |
| `/profile` | Reputation and history |
| `/admin` | Operator console: disputes, arbiters, flags, audit logs |
| `/developer` | Contract inspector for builders |
| `/help` | Guides and FAQ |

## Quick start

```bash
git clone https://github.com/Pulse-escrow/pulse-escrow-frontend
cd pulse-escrow-frontend
npm install                 # .npmrc sets legacy-peer-deps
cp .env.example .env.local  # set NEXT_PUBLIC_API_URL and your contract ID
npm run dev                 # http://localhost:3000
```

You need the [Freighter](https://www.freighter.app/) extension on **Testnet** and a funded testnet account (Friendbot).

### Environment

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL (required at build time) |
| `NEXT_PUBLIC_STELLAR_NETWORK` | `testnet` or `mainnet` |
| `NEXT_PUBLIC_SOROBAN_RPC_URL` | Soroban RPC endpoint |
| `NEXT_PUBLIC_CONTRACT_ADDRESS` | Deployed escrow contract ID |
| `NEXT_PUBLIC_PULSE_CONTRACT_ID` | Deployed Pulse contract ID (for `/pulse`) |

## Scripts

```bash
npm run build     # production build (31 routes)
npm test          # Jest unit and component tests
npx playwright test
```

## Tech stack

Next.js 15 (App Router), React 18, Tailwind CSS, `@stellar/stellar-sdk`, `@stellar/freighter-api`, Recharts, Jest, Playwright, Storybook, Sentry.

## Project structure

```
app/          Routes (App Router), one folder per page
components/   UI, layout, escrow, dispute, governance, admin components
contexts/     Theme, currency, preferences, toasts, offline state
hooks/        Wallet, escrow and data hooks
i18n/         Translations (6 languages)
lib/          Stellar, API, formatting and Pulse helpers
store/        App state
tests/        Unit, component and e2e tests
```

## Roadmap

- [ ] Wire `/pulse` to the published testnet contract ID
- [ ] Transaction history with Stellar Expert links
- [ ] Mobile-first release flow
- [ ] Shared design tokens across all pages

See [Issues](https://github.com/Pulse-escrow/pulse-escrow-frontend/issues) for open work, including good first issues.

## Ecosystem

| Repo | What |
|------|------|
| [pulse-escrow-contract](https://github.com/Pulse-escrow/pulse-escrow-contract) | Soroban contracts |
| [pulse-escrow-frontend](https://github.com/Pulse-escrow/pulse-escrow-frontend) | Web app (you are here) |
| [pulse-escrow-docs](https://github.com/Pulse-escrow/pulse-escrow-docs) | Architecture, security model, guides |

## License

MIT. See [LICENSE](./LICENSE).
