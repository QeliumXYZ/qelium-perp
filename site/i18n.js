/* QELIUM i18n — English / 中文 (Simplified)
   Exact-string dictionary + phrase fallback for dynamic text.
   Original English text is remembered per node, so switching back is lossless. */
(function(){
"use strict";
var D={
"Another action is in progress.":["另一个操作正在进行中。"],
"QELIUM is busy in another tab.":["QELIUM 在另一个标签页中忙碌。"],
"Action in progress.":["操作正在进行中。"],
"Market price is stale.":["市场价格已过期。"],
"Limit price too far from mark.":["限价与标记价格相差太远。"],
"Order outcome unknown.":["订单结果未知。"],
"Identity check failed.":["身份检查失败。"],
"Lock deferred.":["锁定已推迟。"],
"Connect":["连接"],
"Disconnect":["断开连接"],
"Trade":["交易"],
"Markets":["市场"],
"Profile":["个人中心"],
"Staking":["质押"],
"Quantum":["量子"],
"Docs":["文档"],
"Launch app":["启动应用"],
"Read the docs":["阅读文档"],
"Perpetual trading,":["后量子安全保障下的"],
"secured post-quantum.":["永续合约交易。"],
"How the Quantum Gate works":["量子门如何运作"],
"Quantum gate":["量子门"],
"● Intent in motion":["● 意图进行中"],
"Step 01 — Identity":["步骤 01 — 身份"],
"The account belongs to":["账户属于"],
"you.":["您。"],
"Your browser creates an":["您的浏览器会创建"],
"ML-DSA-65 device key":["ML-DSA-65 设备密钥"],
"for signing and an":["用于签名，以及"],
"SLH-DSA root":["SLH-DSA 根密钥"],
"Step 02 — Intent":["步骤 02 — 意图"],
"Write it once.":["一次写明。"],
"Step 03 — Seal":["步骤 03 — 封存"],
"Only the owner can":["只有所有者可以"],
"seal it.":["封存它。"],
".":["。"],
"Step 04 — Market":["步骤 04 — 市场"],
"Released to a market":["发布到"],
"The sealed intent reaches":["已封存的意图到达"],
"Orderly’s shared orderbook":["Orderly 共享订单簿"],
"Filled intact · 87.45":["完整成交 · 87.45"],
"Step 05 — Owner":["步骤 05 — 所有者"],
"QELIUM requires quantum authorization to close; withdrawing and rotating a lost device key require the quantum identity.":["QELIUM 平仓需要量子授权；提现和轮换丢失的设备密钥需要量子身份。"],
"A leaked wallet alone cannot exit funds.":["仅钱包泄露无法转出资金。"],
"Close · withdraw · recover":["平仓 · 提现 · 恢复"],
"Animated explanation of how QELIUM seals and releases a perpetual trade":["QELIUM 如何封存并释放永续合约交易的动画说明"],
"Device key":["设备密钥"],
"Recovery root":["恢复根密钥"],
"LONG · 3×":["做多 · 3×"],
"Margin":["保证金"],
"Nonce":["Nonce"],
"Expires":["到期时间"],
"60 seconds":["60 秒"],
"Sealed · ML-DSA-65":["已封存 · ML-DSA-65"],
"FILLED · ORDERLY":["已成交 · ORDERLY"],
"USDC · closed by the owner":["USDC · 由所有者平仓"],
"Equity":["权益"],
"Withdraw":["提现"],
"owner signature":["所有者签名"],
"Identity":["身份"],
"Intent":["意图"],
"Seal":["封存"],
"Market":["市场"],
"Owner":["所有者"],
"Root-key recovery":["根密钥恢复"],
"Perpetual · USDC margin · Orderly":["永续 · USDC 保证金 · Orderly"],
"Perpetual · USDC":["永续 · USDC"],
"connect to view":["连接后查看"],
"Unlock your quantum identity to view balances and positions.":["解锁量子身份以查看余额和持仓。"],
"Locked — unlock to view":["已锁定 — 解锁后查看"],
"Qty":["数量"],
"USDC · example PnL · exit ≈ 91.63":["USDC · 示例盈亏 · 平仓价 ≈ 91.63"],
"Export archived identities":["导出已归档身份"],
"Save the backup first":["请先保存备份"],
"I saved this backup offline (copied, shared to my own Files, or downloaded) and understand QELIUM cannot recover it for me.":["我已将此备份离线保存（已复制、分享到我自己的文件或已下载），并理解 QELIUM 无法为我恢复它。"],
"Trading key expired.":["交易密钥已过期。"],
"Open orders list may be truncated.":["未平订单列表可能不完整。"],
"More open orders exist than shown here — check carefully before cancelling or placing new orders.":["实际未平订单多于此处显示 — 取消或下新订单前请仔细核对。"],
"24h change":["24h 涨跌"],
"Mark / Index":["标记 / 指数"],
"24h volume":["24h 成交量"],
"Funding / 8h":["资金费率 / 8h"],
"Open interest":["未平仓量"],
"All":["全部"],
"Crypto":["加密"],
"Stocks":["股票"],
"TradFi":["传统金融"],
"Mark price":["标记价格"],
"No markets here yet.":["此处暂无市场。"],
"Positions":["持仓"],
"Open orders":["未成交订单"],
"History":["历史"],
"Signed intents":["已签名意图"],
"How QELIUM Perp works":["QELIUM Perp 如何运作"],
"Quantum identity":["量子身份"],
"Your account is owned by an ML-DSA-65 device key with an SLH-DSA root for recovery.":["您的账户由 ML-DSA-65 设备密钥拥有，并有 SLH-DSA 根密钥用于恢复。"],
"Sign the intent":["签署意图"],
"Orderly executes":["Orderly 执行"],
"Long":["做多"],
"Short":["做空"],
"Limit":["限价"],
"Limit price":["限价价格"],
"Available":["可用"],
"Max":["最大"],
"Leverage":["杠杆"],
"Position size":["仓位大小"],
"Entry price (est.)":["入场价（估算）"],
"Liquidation price (est.)":["强平价（估算）"],
"Quantum Gate":["量子门"],
"NOT CONNECTED":["未连接"],
"Connect Quantum Identity":["连接量子身份"],
"Order book":["订单簿"],
"Sort: Volume":["排序：成交量"],
"Sort: 24h %":["排序：24h %"],
"Sort: Funding":["排序：资金费率"],
"Price":["价格"],
"Max lev":["最高杠杆"],
"QELIUM Staking":["QELIUM 质押"],
"Status":["状态"],
"Not live yet":["尚未上线"],
"Quantum-signed":["量子签名"],
"Rewards to be published":["奖励待公布"],
"Staking contracts are not deployed yet.":["质押合约尚未部署。"],
"Not connected":["未连接"],
"Wallet not connected":["钱包未连接"],
"Deposit":["入金"],
"Withdraw to wallet":["提现到钱包"],
"Setup required.":["需要设置。"],
"Open positions":["未平仓位"],
"Account":["账户"],
"Refresh balances":["刷新余额"],
"Import backup file":["导入备份文件"],
"Import from text":["从文本导入"],
"Restore previous identity":["恢复之前的身份"],
"Activity":["活动"],
"Your identity":["您的身份"],
"SLH-DSA root key":["SLH-DSA 根密钥"],
"Try the gate":["试用量子门"],
"Sign test intent":["签署测试意图"],
"How QELIUM Perp works, what it costs, and what can still go wrong.":["QELIUM Perp 的运作方式、费用以及仍可能出现的问题。"],
"What is QELIUM Perp?":["什么是 QELIUM Perp？"],
"Why post-quantum?":["为什么需要后量子？"],
"Keys":["密钥"],
"Device key (ML-DSA-65)":["设备密钥 (ML-DSA-65)"],
"— everyday signing.":["— 日常签名。"],
"Root key (SLH-DSA)":["根密钥 (SLH-DSA)"],
"Fees":["费用"],
"Leverage & liquidation":["杠杆与强平"],
"Deposits & withdrawals":["入金与提现"],
"Risks, honestly":["风险说明"],
"Do I need a new wallet?":["我需要新钱包吗？"],
"What if I lose my device key?":["如果设备密钥丢失怎么办？"],
"Can a bot trade for me?":["机器人可以替我交易吗？"],
"Which markets?":["有哪些市场？"],
"Is this live trading?":["这是实盘交易吗？"],
"ML-DSA-65 · signs intents":["ML-DSA-65 · 签署意图"],
"Root key":["根密钥"],
"SLH-DSA · recovery & rotation":["SLH-DSA · 恢复与轮换"],
"Chain":["链"],
"Already have a backup?":["已有备份？"],
"Restore your existing quantum identity, then unlock it with your password.":["恢复您现有的量子身份，然后用密码解锁。"],
"Paste backup text":["粘贴备份文本"],
"Quantum password":["量子密码"],
"Create identity":["创建身份"],
"Cancel":["取消"],
"Your QELIUM Account":["您的 QELIUM 账户"],
"Address":["地址"],
"Network":["网络"],
"Balance":["余额"],
"Connect Wallet":["连接钱包"],
"View on Arbiscan explorer":["在 Arbiscan 浏览器查看"],
"Close":["关闭"],
"From":["从"],
"To":["到"],
"Amount":["金额"],
"ENCRYPTED BACKUP":["加密备份"],
"Save your backup":["保存您的备份"],
"File name":["文件名"],
"Copy backup":["复制备份"],
"Share / save file":["分享 / 保存文件"],
"Done — I saved it":["完成 — 我已保存"],
"Import backup":["导入备份"],
"Withdraw in progress":["提现进行中"],
"This is not failed — please keep this page open.":["这不是失败 — 请保持此页面打开。"],
"Request sent to Orderly":["请求已发送到 Orderly"],
"Waiting for USDC to land in your Quantum Account":["等待 USDC 到达您的量子账户"],
"Approve the final transaction in your wallet":["在钱包中批准最后一笔交易"],
"QUANTUM AUTHORIZATION REQUIRED":["需要量子授权"],
"Authorize with quantum identity":["用量子身份授权"],
"Action":["操作"],
"Cancel — send nothing":["取消 — 不发送任何内容"],
"Connecting…":["连接中…"],
"Connect Quantum":["连接量子"],
"Unlock Quantum Identity":["解锁量子身份"],
"Create Quantum Identity":["创建量子身份"],
"Connect wallet first":["先连接钱包"],
"Setup complete ✓":["设置完成 ✓"],
"READY TO SIGN":["准备签名"],
"LOCKED":["已锁定"],
"Loading live positions…":["加载实时持仓…"],
"Deposit in progress":["入金进行中"],
"Deposit complete ✓":["入金完成 ✓"],
"Withdraw complete ✓":["提现完成 ✓"],
"Withdraw in progress — not failed":["提现进行中 — 不是失败"],
"Deposit in progress — not failed":["入金进行中 — 不是失败"],
"Quantum account":["量子账户"],
"Available margin":["可用保证金"],
"Unrealized PnL":["未实现盈亏"],
"Realized PnL":["已实现盈亏"],
"Renew trading key":["续期交易密钥"],
"Revoke trading key":["撤销交易密钥"],
"Root recovery — rotate device":["根密钥恢复 — 轮换设备"],
"No open positions":["无未平仓位"],
"No open orders":["无未成交订单"],
"Close position":["平仓"],
"Cancel order":["取消订单"],
"Search":["搜索"],
"SEARCH":["搜索"],
"Connect and unlock your quantum identity to view positions, orders and activity.":["连接并解锁量子身份以查看持仓、订单和活动。"],
"Connect and unlock your quantum identity to view positions.":["连接并解锁量子身份以查看持仓。"],
"Connect and unlock your quantum identity to view activity.":["连接并解锁量子身份以查看活动。"],
"Loading live positions, orders and activity…":["加载实时持仓、订单和活动…"],
"No identity yet on this browser.":["此浏览器尚无身份。"],
"Order book unavailable — no live mark price received.":["订单簿不可用 — 尚未收到实时标记价格。"],
"Follow on X":["在 X 上关注"],
"QELIUM token on Xeno":["Xeno 上的 QELIUM 代币"],
"Copy CA":["复制合约地址"],
"View on Xeno":["在 Xeno 查看"],
"Buy QELIUM":["购买 QELIUM"],
"CA copied.":["合约地址已复制。"],
"Where is the QELIUM token?":["QELIUM 代币在哪里？"],
". Contract:":["。合约："],
"for recovery. The Quantum Account contract owns the Orderly account; margin sits in Orderly custody.":["用于恢复。量子账户合约拥有 Orderly 账户；保证金位于 Orderly 托管中。"],
"Backup stays with you":["备份由您保管"],
"Describe the terms.":["写明条款。"],
"Market, direction, margin, leverage, displayed price, nonce and expiry become one QELIUM intent. A market-order price is an estimate, not a bound.":["市场、方向、保证金、杠杆、显示价格、nonce 和到期时间合成为一个 QELIUM 意图。市价单价格是估算，不是价格上限。"],
"Example terms shown":["显示的是示例条款"],
"Password before":["释放前先输入密码"],
"release.":["。"],
"QELIUM hashes and ML-DSA-signs the intent after password re-entry, then verifies it locally. Orderly does not verify ML-DSA for orders.":["重新输入密码后，QELIUM 会哈希并用 ML-DSA 签署意图，然后在本地验证。Orderly 不会为订单验证 ML-DSA。"],
"Verified locally in QELIUM":["在 QELIUM 本地验证"],
"Submitted to":["提交到"],
"Orderly mainnet.":["Orderly 主网。"],
"Orderly’s mainnet orderbook":["Orderly 主网订单簿"],
". Matching, margin and PnL settle inside Orderly; deposits use X Layer.":["。撮合、保证金和盈亏在 Orderly 内结算；存款使用 X Layer。"],
"QELIUM submits with the trade-only key to":["QELIUM 使用仅交易密钥提交到"],
"Example fill · 87.45":["示例成交 · 87.45"],
"Close and withdraw":["经授权平仓和提现"],
"with authorization.":["。"],
"Close · withdraw · recover":["平仓 · 提现 · 恢复"],
"Example entry":["示例入场价"],
"USDC · example PnL":["USDC · 示例盈亏"],
"quantum authorization":["量子授权"],
"QELIUM max leverage":["QELIUM 最高杠杆"],
"Order intent signed in QELIUM":["订单意图在 QELIUM 中签名"],
"Planned · not live":["计划中 · 尚未上线"],
"Staking is":["质押"],
"planned, not live.":["为计划，尚未上线。"],
"Staking — not live":["质押 — 尚未上线"],
"Quantum password before":["释放订单前先输入量子密码"],
"QELIUM releases orders.":["。"],
"Your Quantum Account contract owns the Orderly account. An ML-DSA-65 device key signs in QELIUM; the SLH-DSA root can rotate device and delegate if it remains safe.":["您的量子账户合约拥有 Orderly 账户。ML-DSA-65 设备密钥在 QELIUM 中签名；如果 SLH-DSA 根密钥保持安全，它可以轮换设备和委托。"],
"In QELIUM, long, short, limit, close and cancel each need quantum-password ML-DSA authorization before release. Orderly does not verify that ML-DSA intent; it accepts the trade-only key directly.":["在 QELIUM，做多、做空、限价、平仓和取消在释放前都需要量子密码 ML-DSA 授权。Orderly 不验证该 ML-DSA 意图；它直接接受仅交易密钥。"],
"Fee est. (0.03% taker)":["费用估算（0.03% 吃单费率）"],
"illustrative levels generated around mark — not Orderly order-book depth":["围绕标记价格生成的示例档位 — 不是 Orderly 订单簿深度"],
"QELIUM max lev":["QELIUM 最高杠杆"],
"Staking is planned only. No staking contracts are deployed, deposits are closed, and no yield is promised.":["质押仅为计划。尚未部署质押合约，入金关闭，也不承诺收益。"],
"Not":["尚未"],
"live yet.":["上线。"],
"Save reminder on this device":["在此设备保存提醒"],
"Stake — not live":["质押 — 尚未上线"],
"Authorization not final":["授权方式尚未确定"],
"Terms to be published":["条款待公布"],
"Staking contracts are not deployed on any chain yet.":["任何链上都尚未部署质押合约。"],
"Save backup":["保存备份"],
"Session activity":["本次会话活动"],
"Sign a local test intent and watch three checks run: hash → sign → verify locally. Nothing is sent to Orderly and no funds move.":["签署本地测试意图并查看三项检查：哈希 → 签名 → 本地验证。不会向 Orderly 发送任何内容，也不会移动资金。"],
"Recent intents signed in this browser session. This is not a complete account history, and a signed intent does not prove Orderly or the contract accepted the action.":["本次浏览器会话中最近签署的意图。这不是完整账户历史，签署意图也不证明 Orderly 或合约已接受该操作。"],
"Quantum authorization — and its limits":["量子授权及其限制"],
"Keys and backup":["密钥与备份"],
"Fees and costs":["费用与成本"],
"Token and staking":["代币与质押"],
"Is my backup JSON stored on QELIUM's server?":["我的备份 JSON 会存储在 QELIUM 服务器上吗？"],
"What if I lose my backup or password?":["如果备份或密码丢失怎么办？"],
"Is staking live?":["质押上线了吗？"],
"QELIUM token — launched on Xeno":["QELIUM 代币 — 已在 Xeno 发行"],
"Authorization detail":["授权详情"],
"Authorize & continue":["授权并继续"],
"Reminder saved on this device":["提醒已保存在此设备"],
"SIGNED":["已签名"],
"not shown yet":["尚未显示"],
"Deposit chain":["入金链"],
"unavailable":["不可用"],
"margin mode unknown":["保证金模式未知"],
"isolated (requested)":["逐仓（已请求）"],
"Quantum Account":["量子账户"],
"Signed intents (session)":["已签名意图（本次会话）"],
"Connect wallet and quantum identity":["连接钱包和量子身份"],
"Disconnect wallet and lock quantum identity":["断开钱包并锁定量子身份"],
"Select market":["选择市场"],
"Favorites":["收藏"],
"Search market…":["搜索市场…"],
"Min 12 characters for a new identity — no password reset":["新身份至少 12 个字符 — 无法重置密码"],
"Repeat password (new identity only)":["重复输入密码（仅新身份）"],
"Paste qelium-backup JSON text here":["在此粘贴 qelium-backup JSON 文本"],
"Encrypted QELIUM backup text":["加密的 QELIUM 备份文本"],
"Paste QELIUM backup text":["粘贴 QELIUM 备份文本"],
"Funds progress":["资金进度"],
"Animated explanation of how QELIUM seals and releases a perpetual trade":["QELIUM 如何签署并释放永续合约交易的动画说明"],
"No staking contracts are deployed and no deposits are open. The stake asset, lock terms, reward rate and distribution schedule have not been published, and no yield is promised.":["尚未部署质押合约，入金也未开放。质押资产、锁定期限、奖励率和分配计划尚未公布，也不承诺收益。"],
"Token trading fees and future protocol revenue are planned to fund staking rewards; rewards are not accruing or being distributed through staking yet. The token was launched on Xeno, but Xeno says you cannot buy or sell there — trading happens on external venues. Always verify this contract address; similar names and tickers exist.":["代币交易费用和未来协议收入计划用于质押奖励；奖励尚未通过质押累积或分配。该代币在 Xeno 发行，但 Xeno 表示不能在 Xeno 买入或卖出 — 交易发生在外部平台。请始终核对合约地址；存在相似名称和代码。"],
"In QELIUM, this order also requires quantum-password ML-DSA authorization. Connect and unlock a post-quantum identity first. Orderly itself accepts the trade-only key directly.":["在 QELIUM，此订单还需要量子密码 ML-DSA 授权。请先连接并解锁后量子身份。Orderly 本身会直接接受仅交易密钥。"],
"The stake asset, balance source, lock or cooldown terms, reward rate, distribution schedule and authorization design have not been finalized or published. Trading fees and protocol revenue are planned to fund rewards, but nothing is accruing or being distributed through staking yet.":["质押资产、余额来源、锁定或冷却条款、奖励率、分配计划和授权设计尚未最终确定或公布。交易费用和协议收入计划用于奖励，但尚未通过质押累积或分配任何奖励。"],
"No deposits are open and no yield is promised. Asset, terms, reward source and contract addresses must be published before deposits open. The reminder button only saves a flag in this browser; QELIUM cannot notify you from it.\n  \n \n \n   QELIUM token — launched on Xeno\n   0x5a7a538377c4293919d3a5b17acb427c43d91a63Copy CAView on Xeno\n   Token trading fees and future protocol revenue are planned to fund staking rewards; rewards are not accruing or being distributed through staking yet. The token was launched on Xeno, but Xeno says you cannot buy or sell there — trading happens on external venues. Always verify this contract address; similar names and tickers exist.":["入金未开放，也不承诺收益。开放入金前必须公布资产、条款、奖励来源和合约地址。提醒按钮只在此浏览器保存一个标记；QELIUM 无法据此通知您。"],
"Flexible or locked terms have not been chosen. Lock periods, cooldowns, early-exit rules and the stake asset must be shown before any deposit opens.":["尚未选择灵活或锁定期限。开放任何入金前，必须显示锁定期、冷却期、提前退出规则和质押资产。"],
"Reward source, rate, distribution schedule and contract addresses must be published before the first deposit. No APR or yield is guaranteed.":["首次入金前必须公布奖励来源、利率、分配计划和合约地址。不保证 APR 或收益。"],
"Recovery and device/delegate rotation. If the root secret remains safe, it can rotate in a new device key and delegate. In the current backup format, root, device, delegate and trading secrets are encrypted together under one password; there is no separate root backup, so backup plus password compromise exposes all of them. QELIUM has no admin password reset.":["恢复以及设备/委托轮换。如果根密钥保持安全，它可以轮换新的设备密钥和委托。在当前备份格式中，根、设备、委托和交易密钥在同一密码下一起加密；没有单独的根备份，因此备份加密码泄露会暴露全部密钥。QELIUM 没有管理员密码重置。"],
"Setup registers a delegate and a trade-only Orderly key (read + trading, no asset scope). A leaked trading key can place and close orders until expiry or revocation, but cannot withdraw. The delegate is more powerful: it can add trading keys, settle, and request Orderly withdrawals only into the Quantum Account, so protect the delegate secret too. New QELIUM trading keys last 24 hours and can be renewed or revoked in Profile; revocation of an old key is confirmed only when Orderly accepts it.":["设置会注册委托和仅交易 Orderly 密钥（读取+交易，无资产权限）。仅交易密钥泄露后可在过期或撤销前下单和平仓，但不能提现。委托权限更大：它可以添加交易密钥、结算，并仅向量子账户请求 Orderly 提现，因此也要保护委托密钥。新的 QELIUM 交易密钥有效期为 24 小时，可在个人中心中续期或撤销；旧密钥撤销只有在 Orderly 接受后才算确认。"],
"Orderly does not verify ML-DSA for orders. It accepts the trade-only key directly, so a leaked trading key can trade outside this website until expiry or confirmed revocation, although it cannot withdraw. The delegate secret is more powerful: it can add trading keys, settle PnL, and request Orderly withdrawals only into the Quantum Account.":["Orderly 不为订单验证 ML-DSA。它直接接受仅交易密钥，因此仅交易密钥泄露后可在本网站外交易，直到过期或撤销确认，但不能提现。委托密钥权限更大：它可以添加交易密钥、结算盈亏，并仅向量子账户请求 Orderly 提现。"],
"In the current format, root, device, delegate and trading secrets are encrypted together in one backup blob under one password; there is no separate root backup. Anyone with the backup still needs the password, but a weak password can be guessed offline. If you forget the password, QELIUM cannot reset it or decrypt the backup. If you lose both the backup and this browser's identity record, the password alone cannot recreate the keys. Never send the backup to anyone, and beware malware or fake QELIUM sites: an unlocked session or compromised browser can authorize actions.":["在当前格式中，根、设备、委托和交易密钥在一个备份包中用同一密码一起加密；没有单独的根备份。任何人拿到备份仍需要密码，但弱密码可被离线猜测。如果忘记密码，QELIUM 无法重置或解密备份。如果同时丢失备份和此浏览器的身份记录，仅凭密码无法重新创建密钥。切勿把备份发送给任何人，并警惕恶意软件或假冒 QELIUM 网站：已解锁会话或受感染浏览器可以授权操作。"],
"The order panel fee estimate uses a 0.03% taker rate for both market and limit orders. Actual maker/taker fees may differ, and funding, slippage, gas and deposit/withdraw costs are not included in that estimate. Funding is shown per 8 hours and is exchanged between longs and shorts at the market funding rate; check Orderly's current market data before trading.":["订单面板费用估算对市价单和限价单都使用 0.03% 吃单费率。实际挂单/吃单费用可能不同，资金费率、滑点、gas 以及入金/提现成本不包含在该估算中。资金费率按 8 小时显示，并按市场资金费率在多头和空头之间交换；交易前请查看 Orderly 当前市场数据。"],
"For a withdrawal, you choose the amount and destination wallet first, then re-enter the quantum password. QELIUM attempts PnL settlement, requests withdrawal from Orderly only to your Quantum Account contract, waits for arrival minus the observed 1 USDC Orderly fee, then ML-DSA-signs the contract exit to the authorized connected wallet. Timing varies and can exceed about a minute. If USDC is already in the contract, the contract-only path avoids another Orderly fee. Check Orderly, contract and wallet balances before retrying any pending step.":["提现时，先选择金额和目标钱包，再重新输入量子密码。QELIUM 会尝试结算盈亏，仅向您的量子账户合约请求 Orderly 提现，等待扣除已观察的 1 USDC Orderly 费用后的到账，然后用 ML-DSA 签署到已授权连接钱包的合约退出。时间不一，可能超过约一分钟。如果 USDC 已在合约中，合约内路径可避免另一笔 Orderly 费用。重试任何待处理步骤前，请检查 Orderly、合约和钱包余额。"],
"The separate QELIUM token was launched on Xeno at contract 0x5a7a538377c4293919d3a5b17acb427c43d91a63. Xeno says you cannot buy or sell on Xeno itself; trading happens on external venues, so verify the contract address before using any venue. Token trading fees and future protocol revenue are planned to fund staking rewards. Staking is not live, no staking contracts are deployed, the stake asset and terms are not published, and rewards are not accruing or being distributed through staking yet. No yield or APR is promised.":["单独的 QELIUM 代币在 Xeno 发行，合约为 0x5a7a538377c4293919d3a5b17acb427c43d91a63。Xeno 表示不能在 Xeno 本身买入或卖出；交易发生在外部平台，因此使用任何平台前请核对合约地址。代币交易费用和未来协议收入计划用于质押奖励。质押尚未上线，尚未部署质押合约，质押资产和条款尚未公布，奖励尚未通过质押累积或分配。也不承诺收益或 APR。"],
"Leverage can liquidate margin quickly, especially on volatile markets.":["杠杆可能迅速强平保证金，尤其在波动市场。"],
"Margin sits in Orderly custody. QELIUM's gate does not protect against Orderly hack, freeze, settlement bugs, vault/operator changes, insolvency, or USDC pause/blacklist.":["保证金位于 Orderly 托管中。QELIUM 门控不能防止 Orderly 被黑、冻结、结算错误、金库/运营方变更、资不抵债，或 USDC 暂停/黑名单。"],
"Leaked trading key can trade; leaked delegate can add keys and move Orderly funds into the Quantum Account; leaked device key can authorize contract actions until rotation; leaked root can take over rotation. Backup plus password compromise exposes all secrets in the current format.":["交易密钥泄露可交易；委托泄露可添加密钥并将 Orderly 资金移入量子账户；设备密钥泄露可在轮换前授权合约操作；根密钥泄露可接管轮换。当前格式中备份加密码泄露会暴露全部密钥。"],
"Forgotten password, or loss of backup plus browser identity, can permanently lock the account. There is no admin reset or rescue.":["忘记密码，或同时丢失备份和浏览器身份，可能永久锁定账户。没有管理员重置或救援。"],
"Browser malware, XSS, fake sites and an unlocked session remain risks. The identity auto-locks after 15 minutes of inactivity, but that does not make a compromised device safe.":["浏览器恶意软件、XSS、假冒网站和已解锁会话仍是风险。身份在 15 分钟不活动后自动锁定，但这不能使受感染设备安全。"],
"If the SLH-DSA root secret remains safe, root recovery rotates in a new device key and delegate, then setup must be resumed to link the delegate and add a trading key. Old trading-key revocation is best-effort and may remain unconfirmed until expiry. Keep the single encrypted backup offline; it contains root, device, delegate and trading secrets together.":["如果 SLH-DSA 根密钥保持安全，根恢复会轮换新的设备密钥和委托，然后必须恢复设置以链接委托并添加交易密钥。旧交易密钥撤销是尽力而为，在过期前可能仍未确认。请离线保存唯一的加密备份；它同时包含根、设备、委托和交易密钥。"],
"No. No staking contracts are deployed, deposits are closed, and the stake asset, lock terms, reward rate and distribution schedule are not published. Token trading fees and future protocol revenue are planned to fund rewards; nothing is accruing or being distributed through staking yet, and no yield is promised.":["没有。尚未部署质押合约，入金关闭，质押资产、锁定期限、奖励率和分配计划尚未公布。代币交易费用和未来协议收入计划用于奖励；尚未通过质押累积或分配任何奖励，也不承诺收益。"],
"This in-app browser cannot download the backup file directly, so it is shown here instead of opening raw JSON. Share it only to your own Files, or copy it and store it offline. The backup is not uploaded to QELIUM. Never send it to anyone.":["此应用内浏览器无法直接下载备份文件，因此在此显示，而不是打开原始 JSON。只能分享到您自己的文件，或复制后离线保存。备份不会上传到 QELIUM。切勿发送给任何人。"],
"The backup is encrypted with your quantum password and is not stored on QELIUM's server. It contains root, device, delegate and trading secrets together. Anyone with the file still needs the password, but a weak password can be guessed offline. Forget the password, or lose both the backup and this browser's identity record, and the account can be permanently locked. Restore later with Import backup file or Import from text.":["备份用您的量子密码加密，不存储在 QELIUM 服务器上。它同时包含根、设备、委托和交易密钥。任何人拿到文件仍需要密码，但弱密码可被离线猜测。忘记密码，或同时丢失备份和此浏览器的身份记录，账户可能被永久锁定。之后可用导入备份文件或从文本导入恢复。"],
"Re-enter your quantum password to authorize this action in QELIUM. Order and contract actions then ML-DSA-sign an intent describing the displayed terms; some actions are password-gated without ML-DSA signing. Nothing is sent if you cancel.":["重新输入量子密码以在 QELIUM 授权此操作。订单和合约操作随后会用 ML-DSA 签署描述所显示条款的意图；有些操作只有密码门控，不用 ML-DSA 签名。取消则不会发送任何内容。"],
"— can rotate device key and delegate if the root secret remains safe.":["— 如果根密钥保持安全，可轮换设备密钥和委托。"],
"Delegate":["委托"],
"— links the Quantum Account to Orderly, adds trading keys, settles, and can request withdrawals only into the Quantum Account.":["— 将量子账户链接到 Orderly，添加交易密钥，结算，并仅可向量子账户请求提现。"],
"Trading key":["交易密钥"],
"— read + trading only, no asset/withdraw scope. New QELIUM keys expire in 24 hours; older keys keep their original expiry.":["— 仅读取+交易，无资产/提现权限。新的 QELIUM 密钥 24 小时过期；旧密钥保留原到期时间。"],
"The QELIUM token was launched on":["QELIUM 代币发行于"],
". Contract:":["。合约："],
". Xeno says you cannot buy or sell on Xeno itself; trading happens on external venues. Always verify this address before trading — similar names and tickers exist.":["。Xeno 表示不能在 Xeno 本身买入或卖出；交易发生在外部平台。交易前请始终核对该地址 — 存在相似名称和代码。"],
"No deposits are open and no yield is promised. Asset, terms, reward source and contract addresses must be published before deposits open. The reminder button only saves a flag in this browser; QELIUM cannot notify you from it.":["入金未开放，也不承诺收益。开放入金前必须公布资产、条款、奖励来源和合约地址。提醒按钮只在此浏览器保存一个标记；QELIUM 无法据此通知您。"],
"If you forget the password, QELIUM cannot reset it or decrypt the backup or browser identity. If you lose both the backup and this browser's identity record, the password alone cannot recreate the keys. Either loss can permanently lock the account.":["如果忘记密码，QELIUM 无法重置，也无法解密备份或浏览器身份。如果同时丢失备份和此浏览器的身份记录，仅凭密码无法重新创建密钥。任一丢失都可能永久锁定账户。"],
"Order book unavailable — no current mark price received.":["订单簿不可用 — 尚未收到当前标记价格。"],
"Connect and unlock your quantum identity to view signed intents.":["连接并解锁量子身份以查看已签名意图。"],
"Buy $QELIUM":["购买 $QELIUM"],
"Margin mode":["保证金模式"],
"Isolated (requested)":["逐仓（已请求）"],
"QELIUM home":["QELIUM 首页"],
"Markets ticker":["市场行情条"],
"Connect quantum identity":["连接量子身份"],
"View on Xeno (view only — trade externally)":["在 Xeno 查看（仅查看 — 在外部交易）"],
"Side":["方向"],
"Size":["数量"],
"Entry":["入场价"],
"Mark":["标记价"],
"Time":["时间"],
"Detail":["详情"],
"Digest":["摘要"],
"Created":["已创建"],
"Margin used":["已用保证金"],
"Orderly accountId":["Orderly 账户 ID"],
"Setup":["设置"],
"Orderly holding":["Orderly 持仓余额"],
"Free collateral":["可用抵押品"],
"Contract USDC":["合约 USDC"],
"Wallet USDC":["钱包 USDC"],
"Trading key expiry":["交易密钥到期"],
"unlocked":["已解锁"],
"No favorites yet — tap ☆ on a market.":["尚无收藏 — 点击市场旁的 ☆。"],
"No market matches your search.":["没有符合搜索的市场。"],
"No open positions yet.":["尚无未平持仓。"],
"No signed intents yet.":["尚无已签署意图。"],
"No open orders.":["尚无未成交订单。"],
"No session activity yet. This is not a complete account history.":["尚无会话活动。这不是完整账户历史。"],
"Enter a margin amount.":["请输入保证金金额。"],
"Minimum notional 10 USDC.":["最小名义价值 10 USDC。"],
"No current mark price.":["当前无标记价格。"],
"Close order sent.":["平仓订单已发送。"],
"Cancel failed.":["取消失败。"],
"Close failed.":["平仓失败。"],
"Order failed.":["订单失败。"],
"Cancelled.":["已取消。"],
"No order was sent.":["未发送订单。"],
"Signing intent…":["正在签署意图…"],
"Quantum authorization…":["量子授权中…"],
"Place limit order":["下限价单"],
"Open LONG":["开多"],
"Open SHORT":["开空"],
"Download backup":["下载备份"],
"Root recovery":["根恢复"],
"Connecting wallet…":["正在连接钱包…"],
"Connection rejected.":["连接被拒绝。"],
"Wallet connected.":["钱包已连接。"],
"Deposit to Orderly":["入金到 Orderly"],
"Send to wallet":["发送到钱包"],
"Nothing to withdraw.":["没有可提现余额。"],
"Backup imported.":["备份已导入。"],
"Previous identity restored.":["已恢复之前的身份。"],
"Trading key renewed for 24 hours.":["交易密钥已续期 24 小时。"],
"Trading key revoked.":["交易密钥已撤销。"],
"Root recovery rotated device + delegate.":["根恢复已轮换设备+委托。"],
"Copy failed":["复制失败"],
"Isolated margin is requested from Orderly; real liquidation separation is still being verified. Market-order entry, liquidation and fee figures are estimates; actual maker/taker fees, funding and slippage may differ.":["已向 Orderly 请求逐仓保证金；真实强平隔离仍在验证中。市价单入场、强平和费用数字均为估算；实际挂单/吃单费用、资金费率和滑点可能不同。"],
"PERP · X LAYER":["永续 · X LAYER"],
"MAINNET":["主网"],
"Post-quantum perpetuals · X Layer mainnet · Orderly mainnet":["后量子永续合约 · X Layer 主网 · Orderly 主网"],
"QELIUM is a perpetuals front end live on X Layer mainnet (chain 196) with Orderly mainnet under broker qelium. Your Quantum Account contract owns the Orderly account, while margin sits in Orderly custody. Before QELIUM releases a long, short, limit, close or cancel, you re-enter your quantum password and ML-DSA-sign an intent describing the displayed order terms. Contract deposit, delegate changes and exit are verified on-chain by X Layer’s ML-DSA-65 / SLH-DSA precompiles — there is no QELIUM relayer. A stolen wallet alone cannot exit contract funds, but a stolen trade-only key can still trade until it expires or is revoked. Real funds: perpetuals can lose your full margin.":["QELIUM 是已在 X Layer 主网（链 196）和 broker qelium 下的 Orderly 主网上线的永续合约前端。您的量子账户合约拥有 Orderly 账户，而保证金位于 Orderly 托管中。在 QELIUM 释放做多、做空、限价、平仓或取消之前，您需重新输入量子密码，并用 ML-DSA 签署描述所显示订单条款的意图。合约入金、委托变更和退出由 X Layer 的 ML-DSA-65 / SLH-DSA 预编译在链上验证 — 不存在 QELIUM 中继。仅钱包被盗无法转出合约资金，但仅交易密钥被盗仍可在过期或撤销前交易。真实资金：永续合约可能损失全部保证金。"],
"X Layer MAINNET":["X Layer 主网"],
"Mainnet markets":["主网市场"],
"Live on X Layer mainnet.":["已在 X Layer 主网上线。"],
"Orderly markets, real funds.":["Orderly 市场，真实资金。"],
"Create a post-quantum identity in your browser and sign an intent. QELIUM perpetuals are live on X Layer mainnet and Orderly mainnet with real funds. Staking is still not live.":["在浏览器中创建后量子身份并签署意图。QELIUM 永续合约已在 X Layer 主网和 Orderly 主网上线，使用真实资金。质押仍未上线。"],
"Perp · USDC · Orderly mainnet":["永续 · USDC · Orderly 主网"],
"MAINNET · Orderly":["主网 · Orderly"],
"Matching, margin, liquidation and PnL settlement run inside Orderly. USDC deposits and withdrawals use X Layer and Orderly's vault.":["撮合、保证金、强平和盈亏结算在 Orderly 内部运行。USDC 入金和提现使用 X Layer 和 Orderly 金库。"],
"MAINNET — X Layer (196) · Orderly mainnet. Real funds; perpetuals can lose your full margin. Isolated margin is requested from Orderly; real liquidation separation is still being verified. Market-order entry, liquidation and fee figures are estimates; actual maker/taker fees, funding and slippage may differ.":["主网 — X Layer (196) · Orderly 主网。真实资金；永续合约可能损失全部保证金。已向 Orderly 请求逐仓保证金；真实强平隔离仍在验证中。市价单入场、强平和费用数字均为估算；实际挂单/吃单费用、资金费率和滑点可能不同。"],
"Fifteen existing Orderly mainnet markets under broker qelium. QELIUM does not list new markets or operate the orderbook or vault; margin sits in Orderly custody. Deposits settle on X Layer mainnet (196).":["broker qelium 下的十五个现有 Orderly 主网市场。QELIUM 不新建市场，也不运营订单簿或金库；保证金位于 Orderly 托管中。入金在 X Layer 主网（196）结算。"],
"How stake, unstake and reward claims will be authorized has not been published. Do not assume staked funds will use the same gate as mainnet orders until contracts and terms are released.":["质押、赎回和奖励领取的授权方式尚未公布。在合约和条款发布前，不要假设质押资金会使用与主网订单相同的门控。"],
"Perp mainnet: X Layer · 196":["永续主网：X Layer · 196"],
"Your mainnet Quantum Account, margin balance, positions and session activity.":["您的主网量子账户、保证金余额、持仓和本次会话活动。"],
"Connect and unlock a quantum identity to view or manage this mainnet account.":["连接并解锁量子身份，以查看或管理此主网账户。"],
"Mainnet account":["主网账户"],
"X Layer · 196 · MAINNET":["X Layer · 196 · 主网"],
"Set up mainnet account":["设置主网账户"],
"Deposit, withdraw and trading stay locked until your Quantum Account setup is complete. If you cancel a wallet confirmation, setup is not complete — press":["在量子账户设置完成前，入金、提现和交易保持锁定。如果取消钱包确认，设置未完成 — 请按"],
"Connect, create your quantum identity, then Set up mainnet account: deploy Quantum Account → register/link delegate → add trading key. You will need OKB for X Layer gas and USDC to deposit.":["连接、创建量子身份，然后设置主网账户：部署量子账户 → 注册/链接委托 → 添加交易密钥。您需要 OKB 支付 X Layer gas，并需要 USDC 入金。"],
"Your Quantum Account contract owns the Orderly account. QELIUM requires quantum-password ML-DSA authorization before releasing orders in this app. Contract deposit, delegate changes and exit are verified on-chain by X Layer PQ precompiles; there is no QELIUM relayer that can authorize exit. Orderly accepts the trade-only key directly, so protect it: it can trade until expiry/revocation, but cannot withdraw.":["您的量子账户合约拥有 Orderly 账户。QELIUM 在此应用释放订单前要求量子密码 ML-DSA 授权。合约入金、委托变更和退出由 X Layer PQ 预编译在链上验证；不存在可授权退出的 QELIUM 中继。Orderly 会直接接受仅交易密钥，请妥善保护：它可在过期或撤销前交易，但不能提现。"],
"In QELIUM it signs long, short, limit, close and cancel intents after password re-entry; QELIUM verifies that intent locally before using the trade-only key. Orderly does not verify ML-DSA for orders. For contract deposit, delegate changes and exit, the Quantum Account calls X Layer’s ML-DSA-65 precompile (0x786c617965720000000000000000000000000100) in the same transaction; root recovery uses the SLH-DSA precompile (0x786c617965720000000000000000000000000101). No QELIUM relayer registers or can forge an authorization.":["在 QELIUM，重新输入密码后它会签署做多、做空、限价、平仓和取消意图；QELIUM 在使用仅交易密钥前会在本地验证该意图。Orderly 不为订单验证 ML-DSA。对于合约入金、委托变更和退出，量子账户会在同一笔交易中调用 X Layer 的 ML-DSA-65 预编译（0x786c617965720000000000000000000000000100）；根恢复使用 SLH-DSA 预编译（0x786c617965720000000000000000000000000101）。不存在可注册或伪造授权的 QELIUM 中继。"],
"A perpetuals front end live on X Layer mainnet (chain 196) with Orderly mainnet under broker qelium. Real funds are at risk. QELIUM uses existing Orderly markets and does not list new markets or operate the orderbook or vault. Your per-user Quantum Account contract owns the Orderly account, while margin and PnL sit inside Orderly custody. Verify the contracts before depositing: Quantum Account factory":["已在 X Layer 主网（链 196）和 broker qelium 下的 Orderly 主网上线的永续合约前端。真实资金面临风险。QELIUM 使用现有 Orderly 市场，不新建市场，也不运营订单簿或金库。您的个人量子账户合约拥有 Orderly 账户，而保证金和盈亏位于 Orderly 托管中。入金前请核对合约：量子账户工厂"],
", Orderly vault":[", Orderly 金库"],
", USDC (6 decimals)":[", USDC（6 位小数）"],
"Before QELIUM releases a long, short, limit, close or cancel, you re-enter your quantum password and QELIUM ML-DSA-signs an intent describing the displayed order terms, then verifies it locally before submitting with the trade-only key. A market-order entry price is an estimate, not an enforceable price bound. Deposit, withdraw, backup save, trading-key renew/revoke and root recovery also re-ask for the quantum password; not every password-gated action is ML-DSA-signed.":["在 QELIUM 释放做多、做空、限价、平仓或取消之前，您需重新输入量子密码，QELIUM 会用 ML-DSA 签署描述所显示订单条款的意图，然后在本地验证，再用仅交易密钥提交。市价单入场价是估算，不是可执行的价格上限。入金、提现、保存备份、续期/撤销交易密钥和根恢复也会再次要求量子密码；并非每个密码门控操作都会用 ML-DSA 签名。"],
"For contract deposit, delegate changes and exit, the Quantum Account contract calls X Layer’s PQ precompiles in the same transaction: ML-DSA-65 at":["对于合约入金、委托变更和退出，量子账户合约会在同一笔交易中调用 X Layer 的 PQ 预编译：ML-DSA-65 位于"],
"and SLH-DSA at":["，SLH-DSA 位于"],
". The signature is verified on-chain; there is no QELIUM relayer, and QELIUM’s server cannot authorize an exit. There has been no independent third-party audit, so start with a small amount.":["。签名在链上验证；不存在 QELIUM 中继，QELIUM 服务器无法授权退出。尚未进行独立第三方审计，请从小额开始。"],
"— signs order intents in QELIUM and contract intents verified by the X Layer ML-DSA precompile.":["— 在 QELIUM 签署订单意图，以及由 X Layer ML-DSA 预编译验证的合约意图。"],
"Keys are generated in your browser. The encrypted identity record is stored in this browser's localStorage, and you should also save the encrypted backup JSON offline. The backup JSON, password and secrets are not uploaded to QELIUM's server. QELIUM's worker only proxies RPC and Orderly requests, so it can see account addresses, account IDs and request metadata. It never receives your password or secrets, and it cannot authorize a contract exit.":["密钥在您的浏览器中生成。加密身份记录存储在此浏览器的 localStorage 中，您还应离线保存加密备份 JSON。备份 JSON、密码和密钥不会上传到 QELIUM 服务器。QELIUM worker 仅代理 RPC 和 Orderly 请求，因此可以看到账户地址、账户 ID 和请求元数据。它从不接收您的密码或密钥，也无法授权合约退出。"],
"Setup, deposit, withdraw and exit require OKB gas on X Layer from your wallet. A deposit also requires Orderly's vault deposit fee in OKB: QELIUM reads the fee, shows it before you authorize, signs a maximum fee 20% above it, and the contract refunds any excess OKB sent. Withdrawals currently show an observed 1 USDC Orderly fee hardcoded in this interface; that fee belongs to Orderly, not QELIUM, and may change. Any QELIUM front-end margin above Orderly's base fee must be shown before you authorize.":["设置、入金、提现和退出需要钱包支付 X Layer 上的 OKB gas。入金还需要以 OKB 支付 Orderly 金库入金费：QELIUM 会读取费用，在您授权前显示，签署高出 20% 的最高费用，合约会退还多发送的 OKB。提现目前显示界面中硬编码的已观察 1 USDC Orderly 费用；该费用属于 Orderly，不属于 QELIUM，且可能变化。QELIUM 在 Orderly 基础费用之上增加的任何前端费用都必须在您授权前显示。"],
"QELIUM caps leverage at 10x on the fifteen listed mainnet markets, but Orderly may still reject a leverage or order. Before release, QELIUM sets the chosen leverage with an isolated-margin flag and sends the order as isolated-margin. Real isolated-margin liquidation separation is still being verified, so do not rely on complete separation between positions yet. The liquidation price in the panel is a simplified estimate; Orderly margin rules, mark price, funding, fees and fills control the real outcome.":["QELIUM 将十五个已列主网市场的杠杆上限设为 10 倍，但 Orderly 仍可能拒绝杠杆或订单。释放前，QELIUM 会以逐仓保证金标记设置所选杠杆，并以逐仓保证金发送订单。真实的逐仓强平隔离仍在验证中，因此目前不要依赖持仓之间的完全隔离。面板中的强平价是简化估算；Orderly 保证金规则、标记价格、资金费率、费用和成交决定真实结果。"],
"Setup order is: deploy Quantum Account → register/link delegate → add trading key. There is no faucet on mainnet: you need OKB in your wallet for X Layer gas and USDC on X Layer to deposit. An earlier identity or backup keeps the same quantum keys; on unlock it is migrated to a new mainnet Quantum Account with a fresh delegate and trading key, and old balances do not carry over.":["设置顺序为：部署量子账户 → 注册/链接委托 → 添加交易密钥。主网没有水龙头：您需要在钱包中持有 OKB 支付 X Layer gas，并持有 X Layer 上的 USDC 入金。早期身份或备份保留相同量子密钥；解锁时会迁移到新的主网量子账户，并使用新的委托和交易密钥，旧余额不会结转。"],
"For a deposit, you choose the amount first, then re-enter the quantum password. USDC already in the Quantum Account contract is used first; any remainder is transferred from your connected wallet, which also pays gas and any deposit fee. The deposit then enters Orderly's mainnet vault and margin system.":["入金时，先选择金额，再重新输入量子密码。先使用量子账户合约中已有的 USDC；不足部分从连接的钱包转入，钱包还支付 gas 和任何入金费。入金随后进入 Orderly 主网金库和保证金系统。"],
"No QELIUM relayer can authorize contract exit; the remaining contract risk is the correctness of the Quantum Account contract and X Layer PQ precompiles, plus your own keys.":["不存在可授权合约退出的 QELIUM 中继；剩余合约风险是量子账户合约和 X Layer PQ 预编译的正确性，以及您自己的密钥。"],
"Contracts and this app have not had an independent third-party audit. This is mainnet with real funds — start with a small amount you can afford to lose.":["合约和此应用尚未经过独立第三方审计。这是使用真实资金的主网 — 请从您能承受损失的小额开始。"],
"No. Your X Layer wallet connects, pays OKB gas, and can supply deposit USDC. The quantum identity is created in the browser; the Quantum Account contract owns the Orderly account.":["不需要。您的 X Layer 钱包负责连接、支付 OKB gas，并可提供入金 USDC。量子身份在浏览器中创建；量子账户合约拥有 Orderly 账户。"],
"No. The backup JSON, password and secrets are generated and encrypted in your browser and are not uploaded to QELIUM. The encrypted identity record stays in this browser's localStorage, and the backup file stays wherever you save it. QELIUM's worker only proxies RPC/Orderly requests and cannot authorize an exit. Never send your backup to anyone.":["不会。备份 JSON、密码和密钥在您的浏览器中生成并加密，不会上传到 QELIUM。加密身份记录保留在此浏览器的 localStorage 中，备份文件保留在您保存的位置。QELIUM worker 仅代理 RPC/Orderly 请求，无法授权退出。切勿把备份发送给任何人。"],
"A bot with the trading key can trade directly through Orderly without QELIUM's password gate. The key is read + trading only and new QELIUM keys expire in 24 hours; if leaked it can trade until expiry or confirmed revocation, but cannot withdraw. Contract exit in QELIUM requires quantum-password ML-DSA authorization verified on-chain by the X Layer precompile.":["持有交易密钥的机器人可绕过 QELIUM 密码门控，直接通过 Orderly 交易。该密钥仅可读取+交易，新的 QELIUM 密钥 24 小时过期；泄露后可在过期或撤销确认前交易，但不能提现。在 QELIUM 合约退出需要量子密码 ML-DSA 授权，并由 X Layer 预编译在链上验证。"],
"Fifteen existing Orderly mainnet markets: OKB, ETH, BTC, SOL, ZEC, HYPE, DOGE, XRP, BNB, LINK, AVAX, NEAR, AAVE, TAO and INJ perpetuals. Stocks and TradFi tabs are empty states, not live markets.":["十五个现有 Orderly 主网市场：OKB、ETH、BTC、SOL、ZEC、HYPE、DOGE、XRP、BNB、LINK、AVAX、NEAR、AAVE、TAO 和 INJ 永续合约。股票和 TradFi 标签是空状态，不是已上线市场。"],
"Yes. QELIUM perpetuals are live on X Layer mainnet (196) with Orderly mainnet market data and real funds. Staking is still not live. Start with a small amount you can afford to lose.":["是的。QELIUM 永续合约已在 X Layer 主网（196）上线，使用 Orderly 主网市场数据和真实资金。质押仍未上线。请从您能承受损失的小额开始。"],
"QELIUM Perp. Market data: Orderly mainnet API via QELIUM proxy; values may be stale or unavailable. Perpetuals are live on X Layer mainnet (196) with real funds; staking is not live. Nothing here is financial advice. Perpetuals are leveraged and can lose your full margin.":["QELIUM Perp。市场数据：通过 QELIUM 代理获取的 Orderly 主网 API；数值可能过期或不可用。永续合约已在 X Layer 主网（196）上线，使用真实资金；质押未上线。此处内容不是财务建议。永续合约带杠杆，可能损失全部保证金。"],
"Create a post-quantum identity in this browser. Your Quantum Account contract will own the Orderly account. QELIUM requires quantum-password ML-DSA authorization before releasing long, short, limit, close or cancel in this app; contract exit is verified on-chain by X Layer’s ML-DSA precompile, with no QELIUM relayer.":["在此浏览器中创建后量子身份。您的量子账户合约将拥有 Orderly 账户。QELIUM 在此应用释放做多、做空、限价、平仓或取消前要求量子密码 ML-DSA 授权；合约退出由 X Layer 的 ML-DSA 预编译在链上验证，不存在 QELIUM 中继。"],
"Keys are generated in your browser and encrypted with your password. Save the encrypted backup offline; it is not uploaded to QELIUM. Contract signatures are verified on-chain by X Layer PQ precompiles; there is no QELIUM relayer.":["密钥在您的浏览器中生成并用密码加密。请离线保存加密备份；它不会上传到 QELIUM。合约签名由 X Layer PQ 预编译在链上验证；不存在 QELIUM 中继。"],
"X Layer mainnet wallet":["X Layer 主网钱包"],
"Connect an EVM wallet on X Layer MAINNET (chain 196). Your wallet pays OKB gas and can supply deposit USDC; the quantum identity authorizes account actions in QELIUM.":["连接 X Layer 主网（链 196）上的 EVM 钱包。您的钱包支付 OKB gas 并可提供入金 USDC；量子身份在 QELIUM 中授权账户操作。"],
"View on X Layer explorer":["在 X Layer 浏览器查看"],
"MAINNET · USDC · REAL FUNDS":["主网 · USDC · 真实资金"],
"Orderly accepts a trade-only key for orders and does not verify ML-DSA; this password gate is enforced by QELIUM before release. Contract deposit/exit signatures are verified on-chain by X Layer’s ML-DSA-65 precompile; there is no QELIUM relayer.":["Orderly 接受仅交易密钥下单且不验证 ML-DSA；此密码门控由 QELIUM 在释放前执行。合约入金/退出签名由 X Layer 的 ML-DSA-65 预编译在链上验证；不存在 QELIUM 中继。"],
"QELIUM Perp — Quantum-gated perpetuals — X Layer mainnet":["QELIUM Perp — 量子门控永续合约 — X Layer 主网"],
"Order released to Orderly mainnet.":["订单已释放到 Orderly 主网。"],
"Orderly mainnet · broker qelium":["Orderly 主网 · broker qelium"],
"MAINNET · chain 196":["主网 · 链 196"],
"mainnet account":["主网账户"],
"Switch to X Layer MAINNET":["切换到 X Layer 主网"],
"mainnet · real funds":["主网 · 真实资金"]
};
/* phrase fallback for long/dynamic sentences (longest first) */
var P=[
["This in-app browser cannot download the backup file directly, so it is shown here instead of opening raw JSON. Share it to Files, or copy it and store it offline. Never send it to anyone.","此应用内浏览器无法直接下载备份文件，因此在此显示，而不是打开原始 JSON。请分享到文件，或复制后离线保存。切勿发送给任何人。"],
["Paste the full QELIUM backup text you copied earlier. Your wallet must be connected first; then unlock with your quantum password.","粘贴您之前复制的完整 QELIUM 备份文本。必须先连接钱包；然后用量子密码解锁。"],
["Funds settle inside Orderly's system; QELIUM's gate protects authorization, it does not change Orderly custody.","资金在 Orderly 系统内结算；QELIUM 的门保护授权，不改变 Orderly 的托管。"],
["Post-quantum signatures are large (~3.3 KB); QELIUM suits position-level actions, not high-frequency scalping.","后量子签名较大（约 3.3 KB）；QELIUM 适合仓位级操作，不适合高频剥头皮。"],
["Leverage can liquidate your margin quickly, especially on volatile markets.","杠杆可能迅速强平您的保证金，尤其在波动市场。"],
["No wallet popup yet — that is normal","尚无钱包弹窗 — 这是正常的"],
["Still processing — not failed","仍在处理 — 不是失败"],
["quantum password","量子密码"],
["Quantum Account","量子账户"],
["in progress","进行中"],
["trading key","交易密钥"],
["to resume.","继续。"],
["not failed","不是失败"],
["Reminder saved on this device only.","提醒仅保存在此设备。"],
["No email or server waitlist exists, so QELIUM cannot notify you from this setting.","不存在电子邮件或服务器候补名单，因此 QELIUM 无法据此通知您。"],
["No session activity yet. This is not a complete account history.","尚无本次会话活动。这不是完整账户历史。"],
["Connect and unlock your quantum identity to view positions, orders and session activity.","连接并解锁量子身份以查看持仓、订单和本次会话活动。"],
["QELIUM will hash and ML-DSA-sign an intent describing the displayed terms, verify it locally, then submit with the trade-only key. Orderly does not verify ML-DSA.","QELIUM 会哈希并用 ML-DSA 签署描述所显示条款的意图，在本地验证，然后用仅交易密钥提交。Orderly 不验证 ML-DSA。"],
["In QELIUM, this order also requires quantum-password ML-DSA authorization. Connect and unlock a post-quantum identity first. Orderly itself accepts the trade-only key directly.","在 QELIUM，此订单还需要量子密码 ML-DSA 授权。请先连接并解锁后量子身份。Orderly 本身会直接接受仅交易密钥。"],
["notional, may be partial","名义价值，可能不完整"],
["Connect and unlock your quantum identity to view session activity.","连接并解锁量子身份以查看本次会话活动。"],
["Local test intent signed & verified.","本地测试意图已签名并验证。"],
["Nothing was sent to Orderly.","未向 Orderly 发送任何内容。"],
["Wait for the current","等待当前"],
["action to finish. Parallel actions are blocked to reduce duplicate or conflicting submissions.","操作完成。并行操作会被阻止，以减少重复或冲突提交。"],
["Save its backup from Profile and store it offline.","从个人中心保存备份并离线存储。"],
["It is not uploaded to QELIUM. Forget the password, or lose the backup and this browser identity, and the account can be permanently locked.","它不会上传到 QELIUM。忘记密码，或丢失备份和此浏览器身份，账户可能被永久锁定。"],
["Re-enter your quantum password to save the encrypted backup. It is not uploaded to QELIUM. Anyone with this file still needs the password, but a weak password can be guessed offline; store it offline and never share it.","重新输入量子密码以保存加密备份。它不会上传到 QELIUM。任何人拿到文件仍需要密码，但弱密码可被离线猜测；请离线保存且切勿分享。"],
["Backup was not saved.","备份未保存。"],
["Save only to your own files, store offline, and never send it to anyone.","只能保存到您自己的文件，离线存储，切勿发送给任何人。"],
["Create a new 24-hour read,trading key, verify it, then attempt to revoke the old key. QELIUM will tell you if old-key revocation is not confirmed. The new key cannot withdraw.","创建新的 24 小时读取+交易密钥，验证后尝试撤销旧密钥。如果旧密钥撤销未确认，QELIUM 会告知您。新密钥不能提现。"],
["Revoke the current Orderly trading key now. This key will no longer trade or refresh balances; a delegate holder could still add another key. Funds cannot be withdrawn by this trading key.","立即撤销当前 Orderly 交易密钥。此密钥将不能交易或刷新余额；委托持有者仍可添加另一个密钥。此交易密钥不能提现资金。"],
["Rotate in a NEW ML-DSA device key and NEW delegate using the SLH-DSA root. Then save a fresh backup and resume setup to link the delegate and add a new 24-hour trading key. Old trading-key revocation is best-effort.","使用 SLH-DSA 根密钥轮换新的 ML-DSA 设备密钥和新委托。然后保存新备份并恢复设置，以链接委托并添加新的 24 小时交易密钥。旧交易密钥撤销是尽力而为。"],
["Root recovery rotation confirmed on-chain; setup still required.","根恢复轮换已在链上确认；仍需完成设置。"],
["Live account refresh failed or trading key not accepted.","实时账户刷新失败或交易密钥未被接受。"],
["Check Positions before retrying. Retrying the exact same order reuses the same client order id, which should help Orderly deduplicate it, but do not assume duplication is impossible.","重试前请检查持仓。重试完全相同的订单会复用同一 client order id，应有助于 Orderly 去重，但不要假设不可能重复。"],
["Attempting PnL settlement…","正在尝试结算盈亏…"],
["QELIUM attempts PnL settlement first; settlement can be pending or fail.","QELIUM 会先尝试结算盈亏；结算可能待处理或失败。"],
["Check the instruction and balances below before retrying.","重试前请检查下方说明和余额。"],
["Credit can be pending or rejected.","到账可能延迟或被拒绝。"],
["should credit the Orderly margin account associated with your Quantum Account; refresh to confirm.","应记入与您的量子账户关联的 Orderly 保证金账户；请刷新确认。"],
["After the amount, you re-enter your quantum password and ML-DSA-sign the deposit intent. Contract USDC is used first; any remainder is transferred from your wallet, which also pays gas and any Orderly deposit fee.","选择金额后，您需重新输入量子密码并用 ML-DSA 签署入金意图。先使用合约 USDC；不足部分从您的钱包转入，钱包还支付 gas 和任何 Orderly 入金费。"],
["from your Quantum Account contract first, then your wallet for any remainder, into the Orderly margin account associated with Quantum Account","先从您的量子账户合约、再从钱包补足不足部分，存入与量子账户关联的 Orderly 保证金账户"],
["Your wallet also pays gas and any deposit fee.","您的钱包还支付 gas 和任何入金费。"],
["Timing varies.","时间不一。"],
["Do not deposit again yet","暂时不要再次入金"],
["refresh and check your margin, contract and wallet balances first.","请先刷新并检查保证金、合约和钱包余额。"],
["Check contract, wallet and Orderly balances before retrying.","重试前请检查合约、钱包和 Orderly 余额。"],
["Check Orderly, contract and wallet balances before retrying.","重试前请检查 Orderly、合约和钱包余额。"],
["Authorize withdrawal of","授权提现"],
["observed Orderly fee is 1 USDC","已观察的 Orderly 费用为 1 USDC"],
["Trading key can trade but cannot withdraw. Renewal creates a new 24-hour key and attempts to revoke the old one; unconfirmed revocation will be shown. Delegate can add keys and request withdrawals only into the Quantum Account. Root recovery rotates device + delegate with SLH-DSA, then setup must be resumed.","交易密钥可以交易但不能提现。续期会创建新的 24 小时密钥并尝试撤销旧密钥；未确认的撤销会显示。委托可以添加密钥并仅向量子账户请求提现。根恢复用 SLH-DSA 轮换设备+委托，然后必须恢复设置。"],
["Authorize &","授权并"],
["The encrypted identity record stays in this browser; your backup file stays wherever you saved it.","加密身份记录保留在此浏览器中；备份文件保留在您保存的位置。"],
["Setup required.","需要设置。"],
["unlock quantum identity","解锁量子身份"],
["connect wallet","连接钱包"],
["deploy Quantum Account","部署量子账户"],
["register + link delegate","注册+链接委托"],
["add trading key","添加交易密钥"],
["Not created — press Connect","尚未创建 — 请按连接"],
["Locked — unlock or import backup","已锁定 — 解锁或导入备份"],
["not deployed yet","尚未部署"],
["unknown — renew to set 24h expiry","未知 — 续期以设置 24 小时到期"],
["Renew trading key (24h)","续期交易密钥（24h）"],
["No stock markets yet —","尚无股票市场 —"],
["No TradFi markets yet —","尚无 TradFi 市场 —"],
["If you cancel a wallet confirmation, setup is not complete — press","如果取消钱包确认，设置未完成 — 请按"],
["to resume.","继续。"],
["Setup required.","需要设置。"],
["Deposit, withdraw and trading stay locked until your Quantum Account setup is complete. If you cancel a wallet confirmation, setup is not complete — press","在量子账户设置完成前，入金、提现和交易保持锁定。如果取消钱包确认，设置未完成 — 请按"],
["Connect an EVM wallet on X Layer MAINNET (chain 196). Your wallet pays OKB gas and can supply deposit USDC; the quantum identity authorizes account actions in QELIUM.","连接 X Layer 主网（链 196）上的 EVM 钱包。您的钱包支付 OKB gas 并可提供入金 USDC；量子身份在 QELIUM 中授权账户操作。"],
["Existing Orderly markets such as ETH, BTC, SOL, DOGE, XRP, BNB, LINK and AVAX perpetuals (mainnet).","现有的 Orderly 市场，如 ETH、BTC、SOL、DOGE、XRP、BNB、LINK 和 AVAX 永续合约（主网）。"],
["mainnet account","主网账户"],
["Loading mainnet positions, orders and session activity…","正在加载主网持仓、订单和本次会话活动…"],
["Orderly mainnet, may be partial","Orderly 主网，可能不完整"],
["loading mainnet data","正在加载主网数据"],
["Loading mainnet positions…","正在加载主网持仓…"],
["Delegate and trading key are set up. Deposit USDC to trade.","委托和交易密钥已设置。存入 USDC 即可交易。"],
["Mainnet account ready.","主网账户已就绪。"],
["Account ready.","账户已就绪。"],
["Deposit USDC on X Layer from Profile to start trading; keep OKB in your wallet for gas.","在个人中心存入 X Layer 上的 USDC 开始交易；钱包中保留 OKB 支付 gas。"],
["Move USDC on X Layer mainnet into your Orderly margin account. It is taken from your Quantum Account contract first, otherwise from your wallet. Real funds.","将 X Layer 主网上的 USDC 存入您的 Orderly 保证金账户。先从量子账户合约取用，否则从钱包取用。真实资金。"],
["After the amount, QELIUM reads Orderly’s vault deposit fee in OKB, then you re-enter your quantum password and ML-DSA-sign the deposit intent including a maximum fee 20% above it.","选择金额后，QELIUM 会读取以 OKB 计的 Orderly 金库入金费，然后您需重新输入量子密码，并用 ML-DSA 签署包含高出 20% 最高费用的入金意图。"],
["Excess OKB sent for the fee is refunded by the contract.","多发送的费用 OKB 由合约退还。"],
["Orderly vault deposit fee is","Orderly 金库入金费为"],
["the signed maximum fee is","签署的最高费用为"],
["any excess OKB sent is refunded by the contract","多发送的 OKB 由合约退还"],
["Your wallet also pays X Layer gas.","您的钱包还支付 X Layer gas。"],
["Not enough USDC.","USDC 不足。"],
["Fund USDC on X Layer to your wallet first, or lower the amount. Nothing was sent.","请先向钱包存入 X Layer 上的 USDC，或降低金额。未发送任何内容。"],
["Deposit not started — not enough USDC","入金未开始 — USDC 不足"],
["Contract exit requires an ML-DSA intent verified on-chain by the X Layer precompile; there is no QELIUM relayer. Your wallet pays X Layer OKB gas.","合约退出需要由 X Layer 预编译在链上验证的 ML-DSA 意图；不存在 QELIUM 中继。您的钱包支付 X Layer OKB gas。"],
["QELIUM attempts PnL settlement, requests USDC from Orderly only to your Quantum Account contract, then ML-DSA-signs the contract exit to your authorized wallet, verified on-chain by the X Layer precompile.","QELIUM 会尝试结算盈亏，仅向您的量子账户合约请求 Orderly USDC，然后用 ML-DSA 签署到已授权钱包的合约退出，并由 X Layer 预编译在链上验证。"],
["Orderly withdrawal is requested only to your Quantum Account contract; the final contract exit amount is the arrived amount plus any contract remainder, ML-DSA-signed and verified on-chain by the X Layer precompile.","Orderly 提现仅请求到您的量子账户合约；最终合约退出金额为到账金额加任何合约余额，用 ML-DSA 签名并由 X Layer 预编译在链上验证。"],
["Trading is locked until setup is complete: deploy your Quantum Account, register/link the delegate, add the trading key.","设置完成前交易保持锁定：部署量子账户、注册/链接委托、添加交易密钥。"],
["Deposit, withdraw and trading stay locked until setup is complete","设置完成前，入金、提现和交易保持锁定"],
["switch to X Layer","切换到 X Layer"],
["fund OKB for X Layer setup gas","存入 OKB 用于 X Layer 设置 gas"],
["MAINNET · Orderly · fetched","主网 · Orderly · 获取于"],
["MAINNET · Orderly · data unavailable — last values only","主网 · Orderly · 数据不可用 — 仅显示最后数值"],
["listed markets are Orderly mainnet crypto markets","已列市场为 Orderly 主网加密市场"],
["Migrated to X Layer mainnet.","已迁移到 X Layer 主网。"],
["Same quantum identity; a new mainnet Quantum Account will be set up with a fresh delegate and trading key. Old balances do not carry over. Save a fresh backup after setup.","相同量子身份；将设置新的主网量子账户，并使用新的委托和交易密钥。旧余额不会结转。设置后请保存新备份。"],
["Earlier identity found.","发现早期身份。"],
["Unlock it to migrate the same quantum keys to a new X Layer mainnet Quantum Account (fresh delegate + trading key). Old balances do not carry over.","解锁它，将相同量子密钥迁移到新的 X Layer 主网量子账户（新委托+交易密钥）。旧余额不会结转。"],
["Wallet connected on X Layer MAINNET.","钱包已连接到 X Layer 主网。"],
["Switch your wallet to X Layer (196) MAINNET manually.","请手动将钱包切换到 X Layer (196) 主网。"],
["Refresh requested","已请求刷新"],
["Passwords do not match.","密码不一致。"],
["Re-enter the same password twice.","请两次输入相同密码。"],
["Size too small.","规模太小。"],
["After rounding down to the market tick, notional is below the 10 USDC minimum. Increase margin or leverage.","按市场最小单位向下取整后，名义价值低于 10 USDC 最低要求。请增加保证金或杠杆。"],
["from Orderly mainnet — check the live status above.","来自 Orderly 主网 — 请查看上方实时状态。"],
["Renew it in Profile before trading. Contract and wallet USDC balances still refresh below; deposit/withdraw from the contract are not blocked by the expired key.","交易前请在个人中心续期。合约和钱包 USDC 余额仍会在下方刷新；过期密钥不会阻止合约入金/提现。"],
["No password was requested and nothing was sent.","未要求输入密码，也未发送任何内容。"],
["Orderly balances and positions are hidden until you renew it in Profile.","在个人中心续期前，Orderly 余额和持仓将被隐藏。"],
["contract deposit/withdraw are not blocked.","合约入金/提现不受阻止。"],
["Save your backup first.","请先保存备份。"],
["Copy it, share it to your own Files, or tick the confirmation box. Setup will not continue until the backup is saved — losing it can permanently lock the account.","请复制它、分享到您自己的文件，或勾选确认框。保存备份前设置不会继续 — 丢失备份可能永久锁定账户。"],
["Archive full — nothing was replaced.","归档已满 — 未替换任何内容。"],
["Export archived identities from Profile first, then retry.","请先从个人中心导出已归档身份，然后重试。"],
["Identity changed while unlocking.","解锁期间身份已变更。"],
["Wallet outcome unknown","钱包结果未知"],
["Do NOT retry yet","暂时不要重试"],
["QELIUM first attempts PnL settlement before requesting the withdrawal; settlement can be pending or fail, so the free balance may change and the withdrawal stops if it no longer covers the authorized amount.","QELIUM 会先尝试结算盈亏再请求提现；结算可能待处理或失败，因此可用余额可能变化，若不足以覆盖授权金额，提现将停止。"],
["Deposit intent near expiry — re-signing the same deposit terms with ML-DSA-65…","入金意图即将到期 — 正在用 ML-DSA-65 重新签署相同入金条款…"]
].sort(function(a,b){return b[0].length-a[0].length});

var lang="en";
try{var saved=localStorage.getItem("qelium-lang");
 if(saved==="en"||saved==="zh")lang=saved;
 else{var nav=(navigator.language||"en").toLowerCase();
  lang=nav.indexOf("zh")===0?"zh":"en";
  /* migrate a previously saved Indonesian choice to English */
  if(saved)try{localStorage.setItem("qelium-lang",lang);}catch(e2){}}}catch(e){}

function tr(s){
 if(lang==="en"||!s)return s;
 var lead=s.match(/^\s*/)[0],tail=s.match(/\s*$/)[0],core=s.trim();
 if(!core)return s;
 var out=null;
 if(D[core])out=D[core][0];
 else{
  out=core;
  for(var k=0;k<P.length;k++){if(out.indexOf(P[k][0])>=0)out=out.split(P[k][0]).join(P[k][1]);}
  /* Dictionary substrings for dynamic labels, word-bounded so e.g.
     "Connect" never corrupts "Connecting" and a phrase match above does
     not block translating the rest of the same text node. */
  var keys=Object.keys(D).sort(function(a,b){return b.length-a.length});
  for(var j=0;j<keys.length;j++){var key=keys[j];
   if(key.length<4||out.indexOf(key)<0)continue;
   var parts=out.split(key),res=parts[0];
   for(var q=1;q<parts.length;q++){
    var before=res.slice(-1),after=parts[q].charAt(0);
    var badB=/[A-Za-z0-9]/.test(key.charAt(0))&&/[A-Za-z0-9]/.test(before);
    var badA=/[A-Za-z0-9]/.test(key.slice(-1))&&/[A-Za-z0-9]/.test(after);
    res+=(badB||badA)?key:D[key][0];
    res+=parts[q];}
   out=res;}
 }
 return lead+out+tail;
}
var nodeState=new WeakMap(),attrState=new WeakMap(),applying=false;
function inLangUI(el){return !!(el&&el.closest&&el.closest("#qLangWrap"));}
function processText(node){
 if(!node||node.nodeType!==3)return;
 var p=node.parentElement;
 if(p&&(p.tagName==="SCRIPT"||p.tagName==="STYLE"||inLangUI(p)))return;
 var st=nodeState.get(node);
 if(!st||node.nodeValue!==st.last){st={orig:node.nodeValue,last:node.nodeValue};nodeState.set(node,st);}
 var out=tr(st.orig);
 if(node.nodeValue!==out){st.last=out;node.nodeValue=out;}else st.last=out;
}
function processAttrs(el){
 if(!el||el.nodeType!==1||inLangUI(el))return;
 ["placeholder","title","aria-label"].forEach(function(a){
  if(!el.hasAttribute||!el.hasAttribute(a))return;
  var all=attrState.get(el)||{};attrState.set(el,all);
  var st=all[a],cur=el.getAttribute(a);
  if(!st||cur!==st.last)st=all[a]={orig:cur,last:cur};
  var out=tr(st.orig);st.last=out;
  if(cur!==out)el.setAttribute(a,out);
 });
}
function apply(root){
 if(applying)return;applying=true;
 try{
  root=root||document.body;if(!root)return;
  if(root.nodeType===3)processText(root);
  else{
   processAttrs(root);
   var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);
   var n;while((n=w.nextNode())){if(n.nodeType===3)processText(n);else processAttrs(n);}
  }
  document.documentElement.lang=lang==="zh"?"zh-CN":"en";
  var t=document.querySelector("title");
  if(t&&t.firstChild)processText(t.firstChild);
 }finally{applying=false;}
}
var GLOBE='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/></svg>';
function syncLangUI(){
 var lab=document.getElementById("qLangLabel");
 if(lab)lab.textContent=lang==="zh"?"中文":"EN";
 ["en","zh"].forEach(function(l){
  var o=document.getElementById("qLangOpt-"+l);
  if(o){o.setAttribute("aria-checked",l===lang?"true":"false");
   var c=o.querySelector(".qLangCheck");if(c)c.textContent=l===lang?"✓":"";}
 });
}
function closeLangMenu(){
 var m=document.getElementById("qLangMenu"),b=document.getElementById("qLangBtn");
 if(m)m.style.display="none";
 if(b)b.setAttribute("aria-expanded","false");
}
function setLang(l){
 if(l!=="en"&&l!=="zh")return;
 lang=l;try{localStorage.setItem("qelium-lang",l);}catch(e){}
 syncLangUI();closeLangMenu();
 apply(document.body);apply(document.head);
}
window.qeliumSetLang=setLang;
window.qeliumLang=function(){return lang;};

function injectSwitcher(){
 if(document.getElementById("qLangWrap"))return;
 var btn=document.getElementById("connectBtn");if(!btn||!btn.parentNode)return;
 var wrap=document.createElement("span");
 wrap.id="qLangWrap";
 wrap.style.cssText="position:relative;display:inline-flex;flex:none";
 var b=document.createElement("button");
 b.type="button";b.id="qLangBtn";
 b.setAttribute("aria-label","Language / 语言");
 b.setAttribute("aria-haspopup","menu");b.setAttribute("aria-expanded","false");
 b.title="Language / 语言";
 b.style.cssText="display:inline-flex;align-items:center;gap:5px;background:transparent;color:var(--tx);border:1px solid var(--line2);border-radius:4px;padding:8px 8px;font-size:12px;font-weight:700;cursor:pointer;line-height:1";
 b.innerHTML=GLOBE+'<span id="qLangLabel">EN</span><span aria-hidden="true" style="font-size:9px;opacity:.7">▾</span>';
 var menu=document.createElement("span");
 menu.id="qLangMenu";menu.setAttribute("role","menu");
 menu.style.cssText="display:none;position:absolute;top:calc(100% + 6px);right:0;z-index:120;min-width:132px;background:var(--panel,#141310);border:1px solid var(--line2);border-radius:6px;padding:4px;box-shadow:0 10px 28px rgba(0,0,0,.45)";
 [["en","English"],["zh","中文"]].forEach(function(pair){
  var o=document.createElement("button");
  o.type="button";o.id="qLangOpt-"+pair[0];
  o.setAttribute("role","menuitemradio");o.setAttribute("aria-checked","false");
  o.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;background:transparent;color:var(--tx);border:0;border-radius:4px;padding:9px 10px;font-size:13px;font-weight:600;cursor:pointer;text-align:left";
  o.innerHTML="<span>"+pair[1]+"</span><span class=\"qLangCheck\" aria-hidden=\"true\"></span>";
  o.addEventListener("mouseenter",function(){o.style.background="rgba(201,164,92,.14)";});
  o.addEventListener("mouseleave",function(){o.style.background="transparent";});
  o.addEventListener("click",function(ev){ev.stopPropagation();setLang(pair[0]);});
  menu.appendChild(o);
 });
 b.addEventListener("click",function(ev){
  ev.stopPropagation();
  var open=menu.style.display!=="none";
  menu.style.display=open?"none":"block";
  if(!open){var r=wrap.getBoundingClientRect();
   menu.style.left="auto";menu.style.right="0";
   if(r.right-132<8){menu.style.right="auto";
    menu.style.left=Math.max(8-r.left,0)+"px";}}
  b.setAttribute("aria-expanded",open?"false":"true");
 });
 wrap.appendChild(b);wrap.appendChild(menu);
 btn.parentNode.insertBefore(wrap,btn);
 syncLangUI();
}
document.addEventListener("click",function(ev){
 var wrap=document.getElementById("qLangWrap");
 if(wrap&&!wrap.contains(ev.target))closeLangMenu();
});
document.addEventListener("keydown",function(ev){
 if(ev.key==="Escape")closeLangMenu();
});
function start(){
 injectSwitcher();apply(document.body);apply(document.head);
 var mo=new MutationObserver(function(muts){
  if(applying)return;
  muts.forEach(function(m){
   if(m.type==="characterData")processText(m.target);
   else if(m.type==="attributes")processAttrs(m.target);
   else m.addedNodes.forEach(function(n){
    if(n.nodeType===3)processText(n);
    else if(n.nodeType===1){processAttrs(n);
     var w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),x;
     while((x=w.nextNode())){if(x.nodeType===3)processText(x);else processAttrs(x);}}
   });
  });
  injectSwitcher();
 });
 mo.observe(document.body,{childList:true,subtree:true,characterData:true,
  attributes:true,attributeFilter:["placeholder","title","aria-label"]});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);
else start();
})();
