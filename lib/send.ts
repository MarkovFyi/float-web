import {
  Connection,
  PublicKey,
  Transaction,
  TransactionInstruction,
} from "@solana/web3.js";

export type WalletLike = {
  publicKey: PublicKey | null;
  sendTransaction: (
    tx: Transaction,
    connection: Connection
  ) => Promise<string>;
};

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
  await connection.confirmTransaction(
    { signature: sig, blockhash, lastValidBlockHeight },
    "confirmed"
  );
  return sig;
}
