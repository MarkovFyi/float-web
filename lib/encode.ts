import { sha256 } from "@noble/hashes/sha256";
import { PublicKey } from "@solana/web3.js";

export function anchorDisc(name: string): Buffer {
  return Buffer.from(sha256(new TextEncoder().encode("global:" + name)).subarray(0, 8));
}

export function eventDisc(name: string): Buffer {
  return Buffer.from(sha256(new TextEncoder().encode("event:" + name)).subarray(0, 8));
}

export function u64le(n: bigint | number): Buffer {
  const b = Buffer.alloc(8);
  b.writeBigUInt64LE(typeof n === "bigint" ? n : BigInt(n));
  return b;
}

export function i64le(n: bigint | number): Buffer {
  const b = Buffer.alloc(8);
  b.writeBigInt64LE(typeof n === "bigint" ? n : BigInt(n));
  return b;
}

export function encodePubkey(k: PublicKey): Buffer {
  return Buffer.from(k.toBytes());
}

export function encodeVecPubkey(keys: PublicKey[]): Buffer {
  const head = Buffer.alloc(4);
  head.writeUInt32LE(keys.length);
  return Buffer.concat([head, ...keys.map(encodePubkey)]);
}

export function encodeBool(v: boolean): Buffer {
  return Buffer.from([v ? 1 : 0]);
}
