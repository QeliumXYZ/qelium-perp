# QELIUM trust pack — verify it yourself

The encrypted backup JSON is created in the user's browser (PBKDF2 + AES-GCM)
and is **never uploaded to QELIUM**. Password and secrets never leave the
device. QELIUM's worker only proxies RPC/Orderly requests and cannot
authorize a contract exit. No relayer, no admin, no upgrade, no rescue.

## Verified contracts (Sourcify, chain 196, exact match)

- Quantum Account factory: `0x30d508fB4432E445cd5459e102a8A1e412059812`
  - https://repo.sourcify.dev/196/0x30d508fB4432E445cd5459e102a8A1e412059812
- Quantum Account (example deployment): `0x3551f75f9b5073543A59843C89e793e26D2DBcA0`
  - https://repo.sourcify.dev/196/0x3551f75f9b5073543A59843C89e793e26D2DBcA0
- Compiler: solc 0.8.28+commit.7893614a, optimizer 200 runs.
  Source: `contracts/QuantumAccount.sol` in this repo.

## Offline recovery

`site/recovery.html` is a single self-contained file (also served at
https://qelium.xyz/recovery.html). Download it, disconnect, open it locally:
with the backup JSON + password it decrypts and ML-DSA-signs a Quantum
Account USDC exit on-device, even if qelium.xyz is down. It exits USDC
already in the contract; margin inside Orderly must first be withdrawn to
the contract. The only optional network call is reading nonce/balance from
the public X Layer RPC.

## Deployed build hashes (SHA-256)

Also published at https://qelium.xyz/build-hashes.json

| File | SHA-256 |
|---|---|
| `index.html` | `569377ccf4a9b01f01c5f7948c6022d46e5924003d6765a644b0a4e04c888153` |
| `i18n.js` | `61f3dec63a4588f71d801593ef45a3722be31f9f4d8e6ed13779c43b41a59d59` |
| `qelium-live.js` | `7e8978794849025f95bec9adf8910c66a8d45cdda6f1c6752dad60f5e73973f6` |
| `recovery.html` | `4dbb33a29c7a3ee6b74e6eb3526828033ccbfff02a18a9a046397d6d2a49d63a` |
| `_worker.js` | `f4ca4b0435d404ddaff0d453bbfbde2d0f62d9083a0cba8bb6a66c8a055e3ee6` |
| `404.html` | `b1ed1850c6f4a21aac3e0a856196f6765954becfcdfe1ab55b5f2087ccaea1d9` |

## Honest limits

- Compromised browser / fake site can abuse an unlocked session.
- Backup + password compromise exposes all secrets; losing both locks funds.
- Margin sits in Orderly custody; a leaked trading key can trade (not withdraw).
- No independent third-party audit yet.
