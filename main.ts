// Prediction: Solana's Lowest Price in the Next 24 Hours
// make.fun bounty u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b
//
// Self-contained, deterministic, no network, no env reads, no file reads.
// All market data is embedded below (snapshot taken Wed 2026-12-09 ~08:00 WIB).
// The program computes one predicted lowest SOL price for the next 24h
// and writes a single line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// --- Embedded market snapshot (Wed 2026-12-09 ~08:00 WIB / 01:00 UTC) ---
const snapshot = {
  // Current price and the last 24h range.
  now: 59.95,
  dayRange: { low: 58.54, high: 61.14 },
  // Daily candles: open / high / low / close.
  sessions: [
    { day: "2026-12-08", open: 59.14, high: 61.16, low: 58.58, close: 60.0 },
    { day: "2026-12-07", open: 61.2, high: 62.97, low: 58.94, close: 59.15 },
    { day: "2026-12-06", open: 56.62, high: 63.0, low: 56.49, close: 61.2 },
  ],
  // Trend context.
  change7dPct: -17.5,
  change30dPct: -30.83,
  // The support cluster that has been tested three times since Dec 6.
  supportCluster: { low: 58.5, high: 58.9 },
  supportTests: 3,
};

// --- The call ---
// The $58.50 support has held three times in three days, but each test
// came on lower closes while SOL slid 17.5% in a week. A support tested
// this often in a steep downtrend breaks, and the break overshoots by
// roughly 1.2% of price (the typical flush below a broken level on this
// week's slides). The anchor is the current 24h low: the Dec 6 wick to
// $56.49 was a capitulation spike that bounced straight back to $61.20,
// while the last three sessions all bottomed inside the $58.50–$58.90
// cluster. So the lowest print lands just under the cluster.
const recentLow = snapshot.dayRange.low; // 58.54 — the low of the last 24h
const breakStep = 0.69; // ~1.2% of the current price
const predictedLow = recentLow - breakStep; // 58.54 - 0.69 = 57.85

const line =
  `$${predictedLow.toFixed(2)} — SOL breaks the $${snapshot.supportCluster.low.toFixed(2)} ` +
  `support tested ${snapshot.supportTests} times since Dec 6 as the ` +
  `${Math.abs(snapshot.change7dPct)}% weekly slide continues.`;

// --- Output ---
// The gate requires 1–180 characters of UTF-8 text, not only whitespace.
if (line.length < 1 || line.length > 180 || !line.trim()) {
  throw new Error(`entry line out of gate bounds: ${line.length} chars`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
