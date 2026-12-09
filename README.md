# Prediction: Solana's Lowest Price in the Next 24 Hours

[![make.fun](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/competitions/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![make.fun rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/Tuapaaas/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/rank.svg)](https://make.fun/competitions/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![make.fun reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/Tuapaaas/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/reward.svg)](https://make.fun/competitions/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

Entry for the make.fun bounty "Prediction: Solana's Lowest Price in the Next 24 Hours".

## What it does

`main.ts` predicts the single lowest Solana price in USD over the next 24 hours
and writes one line — one exact price plus a short reason — to `/output/entry.txt`.

The program is fully self-contained and deterministic: it runs with no network,
reads no environment variables and no files outside the repository. All market
data (a snapshot taken Wed 2026-12-09 ~08:00 WIB) is embedded as constants, and
the prediction is computed from it with a transparent rule:

- SOL's $58.50 support was tested three times since Dec 6 while the price slid
  17.5% in a week — a support tested that often in a steep downtrend breaks.
- The call takes the current 24h low ($58.54) minus a ~1.2% break overshoot
  ($0.69) and lands at **$57.85**.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (TypeScript runs as-is). Output is one line,
104 characters, inside the 1–180 character gate.
