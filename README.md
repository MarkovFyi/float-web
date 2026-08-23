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

## What testers run

Enable Corepack, install deps with this repo's package manager, then run the `dev` script:

```bash
corepack enable
# then: install, then the dev script (Next.js)
```

Open the local Next.js URL (default `http://localhost:3000`). Connect a **devnet** wallet.

`register_operator` must be signed by the operator wallet (connect that wallet, then register). The documented operator pubkey in `docs/TESTERS.md` is **not** registered on-chain — register it (or register your own second key and paste that).

Create is signed by the owner. Owner and operator must differ. Then init vault, fund, amend, pause, revoke, owner withdraw. There is **no unpause** and **no refresh-mandate** control in this console.

The execute button is a **client-side honest fail** until the venue execute instruction is wired. `demo_swap` and `demo_yield` are STUB venues. Failed on-chain sends surface `ActionRefused` from program logs when present, plus a Solscan devnet link. A signature is never treated as success when `meta.err` is set.

License: MIT. Site: https://markovhq.com
