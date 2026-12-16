# BacaEceran — Pay-per-article on Fiber Network

**Show Me the Use Case: Fiber Network Product Hackathon** (Nervos/CKB, via CKBoost)
Deadline: Friday 18 Dec 2026 23:59 UTC = Saturday 19 Dec 2026 06:59 WIB.

## Problem
Indonesian indie writers, newsletter authors and niche educators cannot monetise
single articles: card fees and subscription fatigue kill micropayments, and most
readers will not subscribe to ten publications. They will pay a few cents for one
good piece.

## Product
BacaEceran is a bilingual (ID/EN) pay-per-article reader:
- Creator publishes an article and sets a price in CKB (e.g. 0.25–1.00 CKB).
- Reader pays over a Fiber payment channel and the article unlocks instantly.
- Every payment returns a receipt (amount, creator, preimage, timestamp).
- Creator dashboard tracks earnings and sales. No subscription, no account wall
  for reading the catalogue.

## How it uses Fiber
Fiber is Nervos' off-chain payment layer on CKB: funds lock on-chain when a
channel opens, balances update off-chain for fast low-cost micropayments, and CKB
provides final settlement. That is exactly the rail per-article pricing needs —
many tiny payments, near-zero marginal fee, non-custodial.

**Honest status:** this package ships a fully working local demo in which the
channel payment is simulated in-browser (`fiber-adapter.js`, clearly labelled
`demo-simulated-channel`). The adapter documents the real integration path with
the official `@nervosnetwork/fiber-js@0.10.1` browser WASM node
(https://www.fiber.world/docs/quick-start/run-a-node/fiberjs): creator creates a
Fiber invoice with `newInvoice`, reader pays with `sendPayment`, unlock waits for
payment success. Real testnet channel funding (Pudge faucet CKB) is the next step
before judging; no real CKB moves in demo mode and we do not claim otherwise.

## Run locally
```bash
cd fiber-hackathon
python3 -m http.server 8000
# open http://localhost:8000
```
Click “Bayar & baca / Pay & read”, watch balance, earnings and receipt update.
Publish your own article from the creator dashboard.

## Market / GTM (summary)
Target: Indonesian micro-creators (newsletters, tutorials, local business guides)
and their mobile-first readers. Wedge: free catalogue + per-article unlock shared
via WhatsApp/Telegram links. Revenue: small % fee per unlock once on mainnet.
Validation so far is qualitative (creator pain with subscriptions); no traction
is claimed.

## Roadmap
1. Real Fiber testnet payments via fiber-js + Pudge faucet onboarding.
2. Creator payout dashboard + channel liquidity via hosted LSP.
3. Embeddable paywall button for blogs/newsletters; mainnet launch.

Solo builder: grdsky (Indonesia). AI-assisted build, code reviewed by builder.
