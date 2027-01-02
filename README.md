# QELIUM Perp

**Perpetual trading, secured post-quantum.** Live on X Layer mainnet (chain 196): https://qelium.xyz

QELIUM is a quantum-gated perpetual trading platform built on existing Orderly mainnet markets. Each user owns a per-user **Quantum Account contract** on X Layer; that contract — not the user's ordinary wallet — owns the Orderly account.

## How it works

- **ML-DSA-65 device key** (created in the browser) authorizes account actions: set/rotate delegate, deposit, withdraw/exit. Signatures are verified on-chain by X Layer's post-quantum precompiles.
- **SLH-DSA root key** for recovery and device/delegate rotation.
- **Quantum authorization before trading**: long, short, close, and cancel require the quantum password; an ML-DSA intent binds the exact order before QELIUM releases it to Orderly.
- **30 featured perpetual markets** on existing Orderly mainnet markets (OKB, ETH, BTC, SOL, DOGE, XRP, BNB, LINK, AVAX, ZEC, HYPE, NEAR, AAVE, TAO, INJ, SUI, TRX, ARB, POL, MNT, MON, XPL, FET, ONDO, JUP, CAKE, XMR, XAU, TSLA, NVDA), including stocks/TradFi (XAU, TSLA, NVDA).
- **TP/SL**: full-position take-profit / stop-loss via Orderly algo orders (mark-price trigger, market execution on trigger; slippage/gap possible), set/change/cancel from the trade panel, position row, and profile — quantum-authorized like other orders.
- **Spot**: quantum-authorized spot swaps on X Layer (Uniswap V3/V2/v4 routes) — OKB/USDT0, OKB/USDC, OKB/USDG, 量子猫/USDT0, 量子猫/OKB, QELIUM/OKB, LAIKA/wSPCXx — with chart, indicative order book, recent pool trades, price-impact warning/block, and tokens landing directly in the user's wallet. The swap itself is executed by Uniswap contracts; QELIUM's quantum gate runs before the wallet signs.
- **Delegate + trade-only key**: the delegate signs to Orderly for the Quantum Account; the trading key has `read,trading` scope only (no withdraw), 24-hour expiry, renew/revoke in Profile.
- **Withdrawals** from Orderly can only land in the user's Quantum Account contract; funds leave it only with a valid post-quantum signature to the user's wallet.
- The encrypted identity backup stays in the user's browser/device — it is not uploaded to QELIUM's server.

## Mainnet

- Website: https://qelium.xyz
- X: https://x.com/qeliumts
- Chain: X Layer mainnet (196), Orderly broker `qelium`
- Quantum Account factory: `0x30d508fB4432E445cd5459e102a8A1e412059812`
- $QELIUM token: `0x5a7a538377c4293919d3a5b17acb427c43d91a63` (launched on Xeno; trading fees + protocol revenue are planned to fund staking rewards — staking is not live yet, no yield promised)

## Repository layout

- `contracts/` — QuantumAccount + factory Solidity source (no admin, no upgrade, no arbitrary call, no rescue)
- `site/` — web app (single-page, English/中文)
- `worker-src.js` — Cloudflare Pages worker: RPC/Orderly proxy allowlist, rate limits, security headers. No relayer, no faucet.

## Verify it yourself

- Contracts verified on Sourcify (exact match, chain 196) — see [TRUST.md](TRUST.md)
- Offline recovery single file: `site/recovery.html` / https://qelium.xyz/recovery.html
- Deployed build SHA-256 hashes: [TRUST.md](TRUST.md) and https://qelium.xyz/build-hashes.json
- Backup JSON is never uploaded to QELIUM; decryption/signing happen in the browser.

## Honest limits

- Margin sits in Orderly custody; QELIUM controls account ownership and the withdrawal path, not Orderly's vault.
- Orderly does not verify ML-DSA for orders; a leaked trading key can trade until expiry/revoke but cannot withdraw.
- Backup file + password together give full control; losing both locks the account permanently.
- No independent third-party audit yet.
