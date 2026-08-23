# Testers

Human testers only. Devnet SOL and a testers-owned SPL mint are required. Not live Float.

## Hosted console (rotating)

Testers-only preview (not live Float). This URL is a **rotating** deploy host, not a stable alias:

https://float-450i7me7f-kunals-projects-35d3a237.vercel.app

Do not use markovhq.com. Do not treat this as production.
Paste these **devnet** pubkeys (confirmed 24 Aug 2026, 00:20 IST / 23 Aug 2026, 18:50 UTC via `spl-token display` / `solana account`):

| What to paste | Pubkey |
|---|---|
| operator (pubkey only; **not registered**) | `HDkaVzAhAUZo7ngtNXQ49wLideMtmUGewS7AhoEPA3BA` |
| allowlisted mint USDC-d (STUB testers-only; classic SPL, 6 decimals). **Not Circle.** | `J83TSeZ1RXEvGpc76bZsZMcFtuPbJHAhUrmyjYc8wdWH` |
| allowlisted mint DEMO (STUB testers-only; classic SPL, 6 decimals) | `5QVUvYnjc1HAc5UUGMxSWsGLkpYx3zbgZQQ6UarfLBf1` |
| mandate program | `CT2ntFzcG68wx3XXjjcmZRCKjDE52tZtZYirCe6AadPA` |
| demo_swap (STUB) | `GNNjUtWM85L9tWAm8efk2cFx2i4EkKBdkKuksPRmYbEh` |
| demo_yield (STUB) | `6spKhTiuiB9s1hg7Lzn5gjKGk46f8tSb1vEVCnhrgP58` |

Cluster / RPC: Solana **devnet** — `https://api.devnet.solana.com`.

Mint authority is the deployer (`Af1HZgvuD16XVYQzzQTiKH3hToFKx12NPyohpWwBykPy`). A small supply (1000 of each) sits on the deployer ATAs for later airdrop. Ask the deployer for a testers faucet of USDC-d or DEMO; do not treat these as production stables. Paste mints from `docs/FACTS.md`. Not Circle.

The documented operator pubkey above is **not** registered on-chain. `register_operator` must be signed by that operator wallet (or register your own second key and paste that pubkey instead).

1. Follow README: Corepack, then the install and dev scripts.
2. Connect a wallet set to **devnet**.
3. Switch to the operator wallet and click register operator (that wallet must sign). Then switch back to the owner wallet and paste the operator pubkey.
4. Paste an emergency_key (pause/revoke only), mandate_id, and an allowlisted mint from the table.
5. create mandate, init vault, fund, amend, pause, owner withdraw, revoke. There is no unpause and no refresh-mandate panel.
6. Switch to the **operator** wallet (must sign). Paste the mandate **owner** pubkey. Execute sends `execute_swap` to the mandate program (CPI into demo_swap STUB). Not a client-side fake. Over-cap: amend per-tx cap below amount, then execute — the program refuses (`ActionRefused`, e.g. PerTxCapExceeded). There is no separate ActionRefused panel. Refusals show in the fail log (action + reason + Solscan `cluster=devnet`).

Banner on the page: `cluster=devnet, venues=stubs, testers only, not live Float, no token, no TVL`
