import { PublicKey } from "@solana/web3.js";
import { BLOCK_REASONS, type BlockReason, type MandateStatus } from "./constants";
import { eventDisc } from "./encode";

const STATUSES: MandateStatus[] = ["Active", "Paused", "Revoked"];

export type DecodedMandate = {
  owner: string;
  operator: string;
  emergencyKey: string;
  status: MandateStatus;
  mandateId: string;
  createdAt: string;
  expiresAt: string;
  venues: string[];
  tokens: string[];
  perTxCap: string;
  utcDayCap: string;
  utcDaySpent: string;
  nonce: string;
  bump: number;
};

function readPk(buf: Buffer, o: number): string {
  return new PublicKey(buf.subarray(o, o + 32)).toBase58();
}

function readU64(buf: Buffer, o: number): bigint {
  return buf.readBigUInt64LE(o);
}

function readI64(buf: Buffer, o: number): bigint {
  return buf.readBigInt64LE(o);
}

export function decodeMandate(data: Buffer): DecodedMandate {
  let o = 8;
  const owner = readPk(data, o); o += 32;
  const operator = readPk(data, o); o += 32;
  const emergencyKey = readPk(data, o); o += 32;
  const status = STATUSES[data[o] ?? 0] ?? "Active"; o += 1;
  const mandateId = readU64(data, o).toString(); o += 8;
  const createdAt = readI64(data, o).toString(); o += 8;
  const expiresAt = readI64(data, o).toString(); o += 8;
  const venuesRaw: string[] = [];
  for (let i = 0; i < 8; i++) {
    venuesRaw.push(readPk(data, o));
    o += 32;
  }
  const venueLen = data[o] ?? 0; o += 1;
  const tokensRaw: string[] = [];
  for (let i = 0; i < 8; i++) {
    tokensRaw.push(readPk(data, o));
    o += 32;
  }
  const tokenLen = data[o] ?? 0; o += 1;
  const perTxCap = readU64(data, o).toString(); o += 8;
  const utcDayCap = readU64(data, o).toString(); o += 8;
  const utcDaySpent = readU64(data, o).toString(); o += 8;
  o += 8; // utc_day_id
  o += 8; // x402 per call
  o += 8; // x402 day cap
  o += 8; // x402 day spent
  o += 1; // fallback
  const nonce = readU64(data, o).toString(); o += 8;
  const bump = data[o] ?? 0;
  return {
    owner,
    operator,
    emergencyKey,
    status,
    mandateId,
    createdAt,
    expiresAt,
    venues: venuesRaw.slice(0, venueLen),
    tokens: tokensRaw.slice(0, tokenLen),
    perTxCap,
    utcDayCap,
    utcDaySpent,
    nonce,
    bump,
  };
}

export type ActionRefusedEvent = {
  mandate: string;
  actor: string;
  action: string;
  reason: BlockReason | string;
};

function readBorshString(buf: Buffer, o: number): { value: string; next: number } {
  const len = buf.readUInt32LE(o);
  const start = o + 4;
  const end = start + len;
  return { value: buf.subarray(start, end).toString("utf8"), next: end };
}

export function parseActionRefusedFromLogs(logs: string[]): ActionRefusedEvent | null {
  const disc = eventDisc("ActionRefused");
  for (const line of logs) {
    const prefix = "Program data: ";
    const i = line.indexOf(prefix);
    if (i < 0) continue;
    const raw = Buffer.from(line.slice(i + prefix.length).trim(), "base64");
    if (raw.length < 8 + 32 + 32 + 4 + 1) continue;
    if (!raw.subarray(0, 8).equals(disc)) continue;
    let o = 8;
    const mandate = readPk(raw, o); o += 32;
    const actor = readPk(raw, o); o += 32;
    const s = readBorshString(raw, o);
    o = s.next;
    const reasonIdx = raw[o] ?? 255;
    const reason = BLOCK_REASONS[reasonIdx] ?? `unknown(${reasonIdx})`;
    return { mandate, actor, action: s.value, reason };
  }
  return null;
}

export function parseLogsError(logs: string[] | undefined, message: string): string {
  if (!logs || logs.length === 0) return message;
  const custom = logs.find((l) => l.includes("custom program error") || l.includes("Error Code") || l.includes("Error Message"));
  return [message, ...logs.slice(-8)].join("\n");
}
