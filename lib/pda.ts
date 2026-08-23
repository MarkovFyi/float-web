import { PublicKey } from "@solana/web3.js";
import { MANDATE_PROGRAM_ID, PDA_SEEDS } from "./constants";

export function programId(id = MANDATE_PROGRAM_ID): PublicKey {
  return new PublicKey(id);
}

export function operatorPda(authority: PublicKey, program = programId()) {
  return PublicKey.findProgramAddressSync(
    [Buffer.from(PDA_SEEDS.operator), authority.toBuffer()],
    program
  );
}

export function mandatePda(
  owner: PublicKey,
  operator: PublicKey,
  mandateId: bigint | number,
  program = programId()
) {
  const id = Buffer.alloc(8);
  id.writeBigUInt64LE(typeof mandateId === "bigint" ? mandateId : BigInt(mandateId));
  return PublicKey.findProgramAddressSync(
    [Buffer.from(PDA_SEEDS.mandate), owner.toBuffer(), operator.toBuffer(), id],
    program
  );
}

export function vaultPda(mandate: PublicKey, mint: PublicKey, program = programId()) {
  return PublicKey.findProgramAddressSync(
    [Buffer.from(PDA_SEEDS.vault), mandate.toBuffer(), mint.toBuffer()],
    program
  );
}
