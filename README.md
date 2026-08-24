# float-web

**Float Devnet Console** — testers only. This is **not live Float**. No token. No TVL.

Human-only repo. Mandate lifecycle on Solana **devnet** against:

`CT2ntFzcG68wx3XXjjcmZRCKjDE52tZtZYirCe6AadPA`

## Honesty

| Claim | Status |
|---|---|
| Product | Devnet console for testers. **Not live Float.** |
| Cluster | `devnet` (`https://api.devnet.solana.com`). Not mainnet. |
| Mandate | `CT2ntFzcG68wx3XXjjcmZRCKjDE52tZtZYirCe6AadPA` |
| Venues | **stubs** — demo_swap `GNNjUtWM85L9tWAm8efk2cFx2i4EkKBdkKuksPRmYbEh`; demo_yield `6spKhTiuiB9s1hg7Lzn5gjKGk46f8tSb1vEVCnhrgP58` |
| Token / TVL | None. Do not invent a token or TVL. |
| Raise pack | Not in this repo. |

See `docs/FACTS.md` and `docs/TESTERS.md`.

Banner on the page: `cluster=devnet, venues=stubs, testers only, not live Float, no token, no TVL`

## What testers run

```bash
corepack enable
pnpm install && pnpm dev
```

Open the local Next.js URL (default `http://localhost:3000`). Connect a **devnet** wallet.

The page has: **register**, **create**, **init vault**, **fund**, **amend**, **pause**, **revoke**, **withdraw**, and **execute (STUB)**. Execute sends on-chain `execute_swap` (operator signer, nonce from the mandate account, CPI target demo_swap). It is **not** a client-side fake. demo_swap is a STUB venue.

There is **no unpause** button, **no refresh-mandate panel**, and **no separate ActionRefused panel**. After send, failed txs are not treated as success; `ActionRefused` (action + reason) is parsed from program logs and shown in the fail log, with a Solscan link (`cluster=devnet`). Over-cap: testers amend per-tx cap below the execute amount, then execute — refusal is on-chain.

`register_operator` must be signed by the **operator wallet**. The documented operator `HDkaVzAhAUZo7ngtNXQ49wLideMtmUGewS7AhoEPA3BA` is a **pubkey only** — it is not registered on-chain. Connect that operator key (or register your own second key) and sign register from it. Owner and operator must differ.

Paste **USDC-d** / **DEMO** mints from `docs/FACTS.md`. These are STUB testers-only classic SPL mints. **Not Circle.** Not production USDC.

License: MIT. Testers: `docs/TESTERS.md` (not markovhq.com).
