# FACTS (verify-first)

As-of: 24 Aug 2026, 00:20 IST / 23 Aug 2026, 18:50 UTC. Quote IDs only as listed here.

| Name | ID | Cluster | Label |
|---|---|---|---|
| mandate | CT2ntFzcG68wx3XXjjcmZRCKjDE52tZtZYirCe6AadPA | Solana devnet | program |
| demo_swap | GNNjUtWM85L9tWAm8efk2cFx2i4EkKBdkKuksPRmYbEh | Solana devnet | STUB |
| demo_yield | 6spKhTiuiB9s1hg7Lzn5gjKGk46f8tSb1vEVCnhrgP58 | Solana devnet | STUB |
| USDC-d mint | J83TSeZ1RXEvGpc76bZsZMcFtuPbJHAhUrmyjYc8wdWH | Solana devnet | STUB testers-only mint (classic SPL, decimals 6). Human name only; on-chain this is a mint, not a branded token. Not live Float. |
| DEMO mint | 5QVUvYnjc1HAc5UUGMxSWsGLkpYx3zbgZQQ6UarfLBf1 | Solana devnet | STUB testers-only mint (classic SPL, decimals 6). Human name only. Not live Float. |
| tester operator | HDkaVzAhAUZo7ngtNXQ49wLideMtmUGewS7AhoEPA3BA | Solana devnet | documented operator pubkey (keypair is local-only, not in git) |
| mint / upgrade authority | Af1HZgvuD16XVYQzzQTiKH3hToFKx12NPyohpWwBykPy | Solana devnet | deployer |

RPC: https://api.devnet.solana.com.

Deployer ATA after mint (for later airdrops; testers can also ask the deployer for a faucet):
- USDC-d ATA `3sHcHvTZ2mZe5pBztZuszLoi2zKsZiVzffeVbihffmDn` — 1000 tokens (raw 1000000000)
- DEMO ATA `4nKKrZN3aiiFrRXXRycpC8pikZ28EDpEXeKay8FwZhQm` — 1000 tokens (raw 1000000000)

This console is testers-only. Not live Float. No token. No TVL. execute_swap is on-chain against the mandate program; the venue is a STUB (demo_swap). Over-cap refusal is on-chain ActionRefused.

Source of program IDs: MarkovFyi/markov-program header + MarkovFyi/markov-sdk FACTS (devnet deploy).

Source of mint / operator IDs (this file, 24 Aug 2026 IST):
- `solana-keygen new --outfile /workspace/secrets/tester-operator.json` then `solana-keygen pubkey`
- `spl-token create-token --decimals 6 --url https://api.devnet.solana.com` (program TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA)
- `spl-token create-account` / `spl-token mint 1000`
- Confirmed with `spl-token display <mint> --url https://api.devnet.solana.com` and `solana account <mint> --url https://api.devnet.solana.com` (owner Tokenkeg…, decimals 6, mint authority Af1HZgvuD16XVYQzzQTiKH3hToFKx12NPyohpWwBykPy)
