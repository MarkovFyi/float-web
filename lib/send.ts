import {
  Connection,
  PublicKey,
  Transaction,
  TransactionInstruction,
} from "@solana/web3.js";
import { parseActionRefusedFromLogs } from "./decode";

export type WalletLike = {
  publicKey: PublicKey | null;
  sendTransaction: (
    tx: Transaction,
    connection: Connection
  ) => Promise<string>;
};

function solscan(sig: string): string {
  return `https://solscan.io/tx/${sig}?cluster=devnet`;
}

function failText(fail: unknown): string {
  if (fail instanceof Error) return fail.message;
  try {
    return JSON.stringify(fail);
  } catch {
    return String(fail);
  }
}

export async function sendIx(
  connection: Connection,
  wallet: WalletLike,
  ixs: TransactionInstruction[]
): Promise<string> {
  if (!wallet.publicKey) throw new Error("Connect a wallet first");
  const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash("confirmed");
  const tx = new Transaction();
  tx.feePayer = wallet.publicKey;
  tx.recentBlockhash = blockhash;
  tx.add(...ixs);
  const sig = await wallet.sendTransaction(tx, connection);

  let confirmErr: unknown = null;
  try {
    const confirmation = await connection.confirmTransaction(
      { signature: sig, blockhash, lastValidBlockHeight },
      "confirmed"
    );
    confirmErr = confirmation.value.err;
  } catch (e) {
    confirmErr = e;
  }

  const parsed = await connection.getTransaction(sig, {
    commitment: "confirmed",
    maxSupportedTransactionVersion: 0,
  });
  const metaErr = parsed?.meta?.err ?? null;
  const logs = parsed?.meta?.logMessages ?? [];

  if (!parsed || confirmErr || metaErr) {
    const refused = parseActionRefusedFromLogs(logs);
    const fail = metaErr ?? confirmErr ?? "transaction missing after confirm";
    if (refused) {
      throw new Error(
        `ActionRefused action=${refused.action} reason=${refused.reason} ${solscan(sig)}`
      );
    }
    throw new Error(`Transaction failed: ${failText(fail)} ${solscan(sig)}`);
  }

  return sig;
}
