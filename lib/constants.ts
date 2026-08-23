export const MANDATE_PROGRAM_ID =
  "CT2ntFzcG68wx3XXjjcmZRCKjDE52tZtZYirCe6AadPA";
export const DEMO_SWAP_PROGRAM_ID =
  "GNNjUtWM85L9tWAm8efk2cFx2i4EkKBdkKuksPRmYbEh";
export const DEMO_YIELD_PROGRAM_ID =
  "6spKhTiuiB9s1hg7Lzn5gjKGk46f8tSb1vEVCnhrgP58";
export const CLUSTER = "devnet" as const;
export const DEVNET_RPC = "https://api.devnet.solana.com";
export const TOKEN_PROGRAM_ID = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";
export const PDA_SEEDS = {
  operator: "operator",
  mandate: "mandate",
  vault: "vault",
} as const;

export const BLOCK_REASONS = [
  "Unauthorized",
  "MandatePaused",
  "MandateRevoked",
  "MandateExpired",
  "VenueNotAllowlisted",
  "TokenNotAllowlisted",
  "PerTxCapExceeded",
  "UtcDayCapExceeded",
  "X402BudgetExceeded",
  "OperatorNotRegistered",
  "InvalidStateTransition",
  "FailClosed",
  "VenueExecuteNotShipped",
] as const;

export type BlockReason = (typeof BLOCK_REASONS)[number];
export type MandateStatus = "Active" | "Paused" | "Revoked";
