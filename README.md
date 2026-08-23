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

Open the local Next.js URL (default `http://localhost:3000`). Connect a **devnet** wallet. Register an operator, create a mandate (operator must already be registered; it is not this wallet), init/fund a vault, amend / pause / unpause / revoke, owner withdraw, optional stub execute (`demo_swap`). Refresh the mandate account. `ActionRefused` is parsed from program logs when present.

License: MIT. Site: https://markovhq.com
testers
