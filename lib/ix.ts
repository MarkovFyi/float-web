import {
  PublicKey,
  SystemProgram,
  TransactionInstruction,
} from "@solana/web3.js";
import { MANDATE_PROGRAM_ID, TOKEN_PROGRAM_ID } from "./constants";
import {
  anchorDisc,
  encodeBool,
  encodePubkey,
  encodeVecPubkey,
  i64le,
  u64le,
} from "./encode";
import { mandatePda, operatorPda, programId } from "./pda";

export type PolicyArgs = {
  venues: PublicKey[];
  tokens: PublicKey[];
  perTxCap: bigint | number;
  utcDayCap: bigint | number;
  x402PerCallCap: bigint | number;
  x402UtcDayCap: bigint | number;
  x402FallbackOk: boolean;
  expiresAt: bigint | number;
};

export type CreateMandateArgs = PolicyArgs & {
  mandateId: bigint | number;
  emergencyKey: PublicKey;
};

function pid(id?: string): PublicKey {
  return programId(id ?? MANDATE_PROGRAM_ID);
}

function policyPayload(a: PolicyArgs) {
  return Buffer.concat([
    i64le(a.expiresAt),
    encodeVecPubkey(a.venues),
    encodeVecPubkey(a.tokens),
    u64le(a.perTxCap),
    u64le(a.utcDayCap),
    u64le(a.x402PerCallCap),
    u64le(a.x402UtcDayCap),
    encodeBool(a.x402FallbackOk),
  ]);
}

export function registerOperatorIx(params: {
  authority: PublicKey;
  programId?: string;
}): TransactionInstruction {
  const program = pid(params.programId);
  const [opPda] = operatorPda(params.authority, program);
  return new TransactionInstruction({
    programId: program,
    keys: [
      { pubkey: params.authority, isSigner: true, isWritable: true },
      { pubkey: opPda, isSigner: false, isWritable: true },
      { pubkey: SystemProgram.programId, isSigner: false, isWritable: false },
    ],
    data: anchorDisc("register_operator"),
  });
}

export function createMandateIx(params: {
  owner: PublicKey;
  operator: PublicKey;
  args: CreateMandateArgs;
  programId?: string;
}): TransactionInstruction {
  const program = pid(params.programId);
  const [opPda] = operatorPda(params.operator, program);
  const [man] = mandatePda(params.owner, params.operator, params.args.mandateId, program);
  const data = Buffer.concat([
    anchorDisc("create_mandate"),
    u64le(params.args.mandateId),
    encodePubkey(params.args.emergencyKey),
    policyPayload(params.args),
  ]);
  return new TransactionInstruction({
    programId: program,
    keys: [
      { pubkey: params.owner, isSigner: true, isWritable: true },
      { pubkey: opPda, isSigner: false, isWritable: false },
      { pubkey: man, isSigner: false, isWritable: true },
      { pubkey: SystemProgram.programId, isSigner: false, isWritable: false },
    ],
    data,
  });
}

export function initVaultIx(params: {
  owner: PublicKey;
  mandate: PublicKey;
  mint: PublicKey;
  vault: PublicKey;
  programId?: string;
}): TransactionInstruction {
  const program = pid(params.programId);
  return new TransactionInstruction({
    programId: program,
    keys: [
      { pubkey: params.owner, isSigner: true, isWritable: true },
      { pubkey: params.mandate, isSigner: false, isWritable: false },
      { pubkey: params.mint, isSigner: false, isWritable: false },
      { pubkey: params.vault, isSigner: false, isWritable: true },
      { pubkey: new PublicKey(TOKEN_PROGRAM_ID), isSigner: false, isWritable: false },
      { pubkey: SystemProgram.programId, isSigner: false, isWritable: false },
    ],
    data: anchorDisc("init_vault"),
  });
}

export function fundIx(params: {
  owner: PublicKey;
  mandate: PublicKey;
  ownerAta: PublicKey;
  vault: PublicKey;
  amount: bigint | number;
  programId?: string;
}): TransactionInstruction {
  const program = pid(params.programId);
  return new TransactionInstruction({
    programId: program,
    keys: [
      { pubkey: params.owner, isSigner: true, isWritable: false },
      { pubkey: params.mandate, isSigner: false, isWritable: false },
      { pubkey: params.ownerAta, isSigner: false, isWritable: true },
      { pubkey: params.vault, isSigner: false, isWritable: true },
      { pubkey: new PublicKey(TOKEN_PROGRAM_ID), isSigner: false, isWritable: false },
    ],
    data: Buffer.concat([anchorDisc("fund"), u64le(params.amount)]),
  });
}

export function amendPolicyIx(params: {
  owner: PublicKey;
  mandate: PublicKey;
  args: PolicyArgs;
  programId?: string;
}): TransactionInstruction {
  const program = pid(params.programId);
  return new TransactionInstruction({
    programId: program,
    keys: [
      { pubkey: params.owner, isSigner: true, isWritable: false },
      { pubkey: params.mandate, isSigner: false, isWritable: true },
    ],
    data: Buffer.concat([anchorDisc("amend_policy"), policyPayload(params.args)]),
  });
}

export function pauseIx(params: {
  authority: PublicKey;
  mandate: PublicKey;
  programId?: string;
}): TransactionInstruction {
  const program = pid(params.programId);
  return new TransactionInstruction({
    programId: program,
    keys: [
      { pubkey: params.authority, isSigner: true, isWritable: false },
      { pubkey: params.mandate, isSigner: false, isWritable: true },
    ],
    data: anchorDisc("pause"),
  });
}

export function revokeIx(params: {
  authority: PublicKey;
  mandate: PublicKey;
  programId?: string;
}): TransactionInstruction {
  const program = pid(params.programId);
  return new TransactionInstruction({
    programId: program,
    keys: [
      { pubkey: params.authority, isSigner: true, isWritable: false },
      { pubkey: params.mandate, isSigner: false, isWritable: true },
    ],
    data: anchorDisc("revoke"),
  });
}

export function ownerWithdrawIx(params: {
  owner: PublicKey;
  mandate: PublicKey;
  ownerAta: PublicKey;
  vault: PublicKey;
  amount: bigint | number;
  programId?: string;
}): TransactionInstruction {
  const program = pid(params.programId);
  return new TransactionInstruction({
    programId: program,
    keys: [
      { pubkey: params.owner, isSigner: true, isWritable: false },
      { pubkey: params.mandate, isSigner: false, isWritable: false },
      { pubkey: params.ownerAta, isSigner: false, isWritable: true },
      { pubkey: params.vault, isSigner: false, isWritable: true },
      { pubkey: new PublicKey(TOKEN_PROGRAM_ID), isSigner: false, isWritable: false },
    ],
    data: Buffer.concat([anchorDisc("owner_withdraw"), u64le(params.amount)]),
  });
}

export { mandatePda, operatorPda };

export function executeSwapIx(params: {
  operator: PublicKey;
  mandate: PublicKey;
  vault: PublicKey;
  venueProgram: PublicKey;
  amount: bigint | number;
  nonce: bigint | number;
  programId?: string;
}): TransactionInstruction {
  const program = pid(params.programId);
  return new TransactionInstruction({
    programId: program,
    keys: [
      { pubkey: params.operator, isSigner: true, isWritable: false },
      { pubkey: params.mandate, isSigner: false, isWritable: true },
      { pubkey: params.vault, isSigner: false, isWritable: false },
      { pubkey: params.venueProgram, isSigner: false, isWritable: false },
    ],
    data: Buffer.concat([
      anchorDisc("execute_swap"),
      u64le(params.amount),
      u64le(params.nonce),
    ]),
  });
}

export function unpauseIx(params: { owner: any; mandate: any; programId?: string; }) {
  const program = pid(params.programId);
  return new TransactionInstruction({
    programId: program,
    keys: [
      { pubkey: params.owner, isSigner: true, isWritable: false },
      { pubkey: params.mandate, isSigner: false, isWritable: true },
    ],
    data: anchorDisc("unpause"),
  });
}
