"use client";

import { useMemo, useState } from "react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import { getAssociatedTokenAddressSync } from "@solana/spl-token";
import {
  DEMO_SWAP_PROGRAM_ID,
  DEMO_YIELD_PROGRAM_ID,
  MANDATE_PROGRAM_ID,
} from "@/lib/constants";
import { mandatePda, operatorPda, vaultPda } from "@/lib/pda";
import {
  amendPolicyIx,
  createMandateIx,
  executeSwapIx,
  fundIx,
  initVaultIx,
  ownerWithdrawIx,
  pauseIx,
  registerOperatorIx,
  revokeIx,
  type PolicyArgs,
} from "@/lib/ix";
import { sendIx } from "@/lib/send";
import { decodeMandate } from "@/lib/decode";

type Log = { kind: "ok" | "fail"; title: string; body: string };

function parseKeys(csv: string): PublicKey[] {
  return csv
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => new PublicKey(s));
}

export default function Page() {
  const { connection } = useConnection();
  const wallet = useWallet();
  const [ownerKey, setOwnerKey] = useState("");
  const [operator, setOperator] = useState("");
  const [emergency, setEmergency] = useState("");
  const [mandateId, setMandateId] = useState("1");
  const [mint, setMint] = useState("");
  const [venues, setVenues] = useState(
    `${DEMO_SWAP_PROGRAM_ID},${DEMO_YIELD_PROGRAM_ID}`
  );
  const [tokens, setTokens] = useState("");
  const [perTxCap, setPerTxCap] = useState("1000000");
  const [utcDayCap, setUtcDayCap] = useState("5000000");
  const [x402Call, setX402Call] = useState("0");
  const [x402Day, setX402Day] = useState("0");
  const [expiresAt, setExpiresAt] = useState(
    String(Math.floor(Date.now() / 1000) + 86400 * 30)
  );
  const [amount, setAmount] = useState("1000");
  const [log, setLog] = useState<Log | null>(null);
  const [busy, setBusy] = useState(false);

  const derived = useMemo(() => {
    try {
      const ownerPk = ownerKey.trim() ? new PublicKey(ownerKey) : wallet.publicKey;
      if (!ownerPk || !operator) return null;
      const op = new PublicKey(operator);
      const mid = BigInt(mandateId || "0");
      const [man] = mandatePda(ownerPk, op, mid);
      const [opPda] = operatorPda(op);
      let vault: string | null = null;
      let ata: string | null = null;
      if (mint) {
        const m = new PublicKey(mint);
        vault = vaultPda(man, m)[0].toBase58();
        ata = wallet.publicKey
          ? getAssociatedTokenAddressSync(m, wallet.publicKey).toBase58()
          : null;
      }
      return {
        mandate: man.toBase58(),
        operatorPda: opPda.toBase58(),
        vault,
        ata,
      };
    } catch {
      return null;
    }
  }, [wallet.publicKey, ownerKey, operator, mandateId, mint]);

  function policy(): PolicyArgs {
    const tokenList = tokens.trim()
      ? parseKeys(tokens)
      : mint
        ? [new PublicKey(mint)]
        : [];
    return {
      venues: parseKeys(venues),
      tokens: tokenList,
      perTxCap: BigInt(perTxCap || "0"),
      utcDayCap: BigInt(utcDayCap || "0"),
      x402PerCallCap: BigInt(x402Call || "0"),
      x402UtcDayCap: BigInt(x402Day || "0"),
      x402FallbackOk: false,
      expiresAt: BigInt(expiresAt || "0"),
    };
  }

  async function run(title: string, build: () => Promise<string>) {
    setBusy(true);
    setLog(null);
    try {
      const sig = await build();
      setLog({
        kind: "ok",
        title,
        body: `signature ${sig}\nhttps://solscan.io/tx/${sig}?cluster=devnet`,
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setLog({ kind: "fail", title: `${title} refused or failed`, body: msg });
    } finally {
      setBusy(false);
    }
  }

  function needWallet() {
    if (!wallet.publicKey) throw new Error("Connect a wallet first");
    return wallet.publicKey;
  }

  function mandateOwner(): PublicKey {
    if (ownerKey.trim()) return new PublicKey(ownerKey);
    const w = needWallet();
    if (operator && w.equals(new PublicKey(operator))) {
      throw new Error("Paste the mandate owner pubkey. The connected wallet is the operator.");
    }
    return w;
  }

  return (
    <>
      <div className="banner">
        cluster=devnet, venues=stubs, testers only, not live Float, no token, no TVL
      </div>
      <div className="wrap">
        <header className="top">
          <div>
            <h1>Float Devnet Console <span className="chip">DEVNET</span></h1>
            <p className="sub">
              Invited testers. Mandate lifecycle on Solana devnet. No marketplace.
            </p>
          </div>
          <div className="wallet-slot">
            <span className="chip">DEVNET</span>
            <WalletMultiButton />
          </div>
        </header>

        <div className="panel program">
          <h2>Program</h2>
          <p className="mono">mandate {MANDATE_PROGRAM_ID}</p>
          <p className="mono">demo_swap (STUB) {DEMO_SWAP_PROGRAM_ID}</p>
          <p className="mono">demo_yield (STUB) {DEMO_YIELD_PROGRAM_ID}</p>
          {derived ? (
            <p className="note mono">
              mandate PDA {derived.mandate}
              <br />
              operator PDA {derived.operatorPda}
              {derived.vault ? (
                <>
                  <br />
                  vault {derived.vault}
                  <br />
                  owner ATA {derived.ata}
                </>
              ) : null}
            </p>
          ) : (
            <p className="note">Connect a wallet and set operator + mandate id to see PDAs.</p>
          )}
        </div>

        <div className="panel">
          <h2>Accounts</h2>
          <div className="grid">
            <div className="row">
              <label>owner pubkey (needed when operator wallet is connected)</label>
              <input value={ownerKey} onChange={(e) => setOwnerKey(e.target.value)} placeholder="blank = connected wallet is owner" />
            </div>
            <div className="row">
              <label>operator pubkey</label>
              <input value={operator} onChange={(e) => setOperator(e.target.value)} placeholder="must differ from owner" />
            </div>
            <div className="row">
              <label>emergency key</label>
              <input value={emergency} onChange={(e) => setEmergency(e.target.value)} placeholder="pause/revoke only" />
            </div>
            <div className="row">
              <label>mandate id (u64)</label>
              <input value={mandateId} onChange={(e) => setMandateId(e.target.value)} />
            </div>
            <div className="row">
              <label>mint (SPL)</label>
              <input value={mint} onChange={(e) => setMint(e.target.value)} placeholder="needed for fund / withdraw / init vault" />
            </div>
            <div className="row">
              <label>venues (csv, stubs default)</label>
              <input value={venues} onChange={(e) => setVenues(e.target.value)} />
            </div>
            <div className="row">
              <label>tokens (csv; blank uses mint)</label>
              <input value={tokens} onChange={(e) => setTokens(e.target.value)} />
            </div>
            <div className="row">
              <label>per-tx cap (test integer)</label>
              <input value={perTxCap} onChange={(e) => setPerTxCap(e.target.value)} />
            </div>
            <div className="row">
              <label>utc day cap (test integer)</label>
              <input value={utcDayCap} onChange={(e) => setUtcDayCap(e.target.value)} />
            </div>
            <div className="row">
              <label>x402 per-call cap (test integer)</label>
              <input value={x402Call} onChange={(e) => setX402Call(e.target.value)} />
            </div>
            <div className="row">
              <label>x402 utc day cap (test integer)</label>
              <input value={x402Day} onChange={(e) => setX402Day(e.target.value)} />
            </div>
            <div className="row">
              <label>expires at (unix)</label>
              <input value={expiresAt} onChange={(e) => setExpiresAt(e.target.value)} />
            </div>
            <div className="row">
              <label>amount (fund / withdraw / execute)</label>
              <input value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
          </div>
          <p className="note">
            Register the operator wallet first (that wallet must sign). Create is signed by the owner. Owner and operator must differ.
          </p>
        </div>

        <div className="panel lifecycle">
          <h2>Lifecycle</h2>
          <div className="actions">
            <button className="act" disabled={busy} onClick={() => run("register_operator", async () => {
              const k = needWallet();
              return sendIx(connection, wallet, [registerOperatorIx({ authority: k })]);
            })}>register operator</button>
            <button className="act" disabled={busy} onClick={() => run("create", async () => {
              const owner = needWallet();
              const op = new PublicKey(operator);
              const ek = new PublicKey(emergency || owner.toBase58());
              return sendIx(connection, wallet, [
                createMandateIx({
                  owner,
                  operator: op,
                  args: { ...policy(), mandateId: BigInt(mandateId), emergencyKey: ek },
                }),
              ]);
            })}>create</button>
            <button className="act" disabled={busy} onClick={() => run("init_vault", async () => {
              const owner = needWallet();
              const op = new PublicKey(operator);
              const m = new PublicKey(mint);
              const [man] = mandatePda(owner, op, BigInt(mandateId));
              const [vault] = vaultPda(man, m);
              return sendIx(connection, wallet, [initVaultIx({ owner, mandate: man, mint: m, vault })]);
            })}>init vault</button>
            <button className="act" disabled={busy} onClick={() => run("fund", async () => {
              const owner = needWallet();
              const op = new PublicKey(operator);
              const m = new PublicKey(mint);
              const [man] = mandatePda(owner, op, BigInt(mandateId));
              const [vault] = vaultPda(man, m);
              const ata = getAssociatedTokenAddressSync(m, owner);
              return sendIx(connection, wallet, [
                fundIx({ owner, mandate: man, ownerAta: ata, vault, amount: BigInt(amount) }),
              ]);
            })}>fund</button>
            <button className="act" disabled={busy} onClick={() => run("amend", async () => {
              const owner = needWallet();
              const op = new PublicKey(operator);
              const [man] = mandatePda(owner, op, BigInt(mandateId));
              return sendIx(connection, wallet, [amendPolicyIx({ owner, mandate: man, args: policy() })]);
            })}>amend</button>
            <button className="act" disabled={busy} onClick={() => run("pause", async () => {
              const authority = needWallet();
              const op = new PublicKey(operator);
              const [man] = mandatePda(authority, op, BigInt(mandateId));
              return sendIx(connection, wallet, [pauseIx({ authority, mandate: man })]);
            })}>pause</button>
            <button className="act" disabled={busy} onClick={() => run("revoke", async () => {
              const authority = needWallet();
              const op = new PublicKey(operator);
              const [man] = mandatePda(authority, op, BigInt(mandateId));
              return sendIx(connection, wallet, [revokeIx({ authority, mandate: man })]);
            })}>revoke</button>
            <button className="act" disabled={busy} onClick={() => run("withdraw", async () => {
              const owner = needWallet();
              const op = new PublicKey(operator);
              const m = new PublicKey(mint);
              const [man] = mandatePda(owner, op, BigInt(mandateId));
              const [vault] = vaultPda(man, m);
              const ata = getAssociatedTokenAddressSync(m, owner);
              return sendIx(connection, wallet, [
                ownerWithdrawIx({ owner, mandate: man, ownerAta: ata, vault, amount: BigInt(amount) }),
              ]);
            })}>withdraw</button>
            <button className="act bad" disabled={busy} onClick={() => run("execute_swap (STUB)", async () => {
              const operatorWallet = needWallet();
              const op = new PublicKey(operator);
              if (!operatorWallet.equals(op)) {
                throw new Error("Connect the operator wallet. execute_swap requires the operator as signer.");
              }
              const owner = mandateOwner();
              const m = new PublicKey(mint);
              const [man] = mandatePda(owner, op, BigInt(mandateId));
              const [vault] = vaultPda(man, m);
              const acc = await connection.getAccountInfo(man);
              if (!acc) throw new Error("mandate account not found on devnet");
              const decoded = decodeMandate(Buffer.from(acc.data));
              const nonce = BigInt(decoded.nonce);
              return sendIx(connection, wallet, [
                executeSwapIx({
                  operator: operatorWallet,
                  mandate: man,
                  vault,
                  venueProgram: new PublicKey(DEMO_SWAP_PROGRAM_ID),
                  amount: BigInt(amount),
                  nonce,
                }),
              ]);
            })}>
              execute (STUB)
            </button>
          </div>
          <p className="note">
            pause and revoke: owner or emergency key. withdraw: owner only, including after revoke. execute_swap is sent on-chain (STUB venue demo_swap). Operator wallet must sign. Over-cap: amend per-tx cap below amount, then execute — program emits ActionRefused.
          </p>
          {log ? (
            <div className={`result ${log.kind === "ok" ? "ok" : "fail"}`}>
              <strong>{log.title}</strong>
              <pre className="mono" style={{ whiteSpace: "pre-wrap", margin: "8px 0 0" }}>
                {log.body}
              </pre>
            </div>
          ) : null}
        </div>
        <p className="foot">
          Testers: follow <code className="mono">docs/TESTERS.md</code> in this repo. Not markovhq.com.
        </p>
      </div>
    </>
  );
}
