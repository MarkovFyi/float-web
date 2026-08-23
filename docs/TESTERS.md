# Testers

Human testers only. Devnet SOL and a testers-owned SPL mint are required.

1. Install workspace deps, then run the Next.js dev script (see README).
2. Connect a wallet set to devnet.
3. register operator on the wallet that will act as operator (a second key).
4. In the owner wallet: paste that operator pubkey, an emergency_key (pause/revoke only), mandate_id, and allowlisted mint.
5. create mandate, init vault, fund, amend / pause / unpause, stub execute (demo_swap) or owner withdraw, revoke.
6. refresh mandate to read the account. Watch ActionRefused for program refusals.

Banner on the page: cluster=devnet venues=stubs. Not live Float.
