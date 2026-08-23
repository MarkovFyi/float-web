# Testers

Human testers only. Devnet SOL and a testers-owned SPL mint are required. Not live Float.

Paste these **devnet** pubkeys (confirmed 24 Aug 2026, 00:20 IST / 23 Aug 2026, 18:50 UTC via `spl-token display` / `solana account`):

| What to paste | Pubkey |
|---|---|
| operator | `HDkaVzAhAUZo7ngtNXQ49wLideMtmUGewS7AhoEPA3BA` |
| allowlisted mint USDC-d (STUB testers-only; classic SPL, 6 decimals) | `J83TSeZ1RXEvGpc76bZsZMcFtuPbJHAhUrmyjYc8wdWH` |
| allowlisted mint DEMO (STUB testers-only; classic SPL, 6 decimals) | `5QVUvYnjc1HAc5UUGMxSWsGLkpYx3zbgZQQ6UarfLBf1` |
| mandate program | `CT2ntFzcG68wx3XXjjcmZRCKjDE52tZtZYirCe6AadPA` |
| demo_swap (STUB) | `GNNjUtWM85L9tWAm8efk2cFx2i4EkKBdkKuksPRmYbEh` |
| demo_yield (STUB) | `6spKhTiuiB9s1hg7Lzn5gjKGk46f8tSb1vEVCnhrgP58` |

Cluster / RPC: Solana **devnet** — `https://api.devnet.solana.com`.

Mint authority is the deployer (`Af1HZgvuD16XVYQzzQTiKH3hToFKx12NPyohpWwBykPy`). A small supply (1000 of each) sits on the deployer ATAs for later airdrop. Ask the deployer for a testers faucet of USDC-d or DEMO; do not treat these as production stables.

1. Install workspace deps, then run the Next.js dev script (see README).
2. Connect a wallet set to **devnet**.
3. register operator — use the operator pubkey above (or register your own second key and paste that instead).
4. In the owner wallet: paste that operator pubkey, an emergency_key (pause/revoke only), mandate_id, and an allowlisted mint from the table.
5. create mandate, init vault, fund, amend / pause / unpause, stub execute (demo_swap) or owner withdraw, revoke.
6. refresh mandate to read the account. Watch ActionRefused for program refusals.

Banner on the page: cluster=devnet venues=stubs. Not live Float.
