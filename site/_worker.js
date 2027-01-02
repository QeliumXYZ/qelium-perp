// QELIUM mainnet worker (Cloudflare Pages _worker.js, advanced mode).
// X Layer mainnet (196) + Orderly mainnet. PQ signatures are verified
// on-chain by X Layer precompiles in the same transaction, so this worker
// holds no keys and cannot authorize anything: it only serves the SPA,
// proxies allowlisted RPC / Orderly requests (browser CORS), and applies
// security headers + rate limits. No relayer, no register, no faucet.
const RPCS = ['https://rpc.xlayer.tech', 'https://xlayerrpc.okx.com', 'https://xlayer.drpc.org'];
const CHAIN_ID = 196;
const FACTORY = '0x30d508fB4432E445cd5459e102a8A1e412059812';
const ORDERLY = 'https://api.orderly.org';

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' https://api.geckoterminal.com https://rpc.xlayer.tech; font-src 'self' data:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'",
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'X-Frame-Options': 'DENY',
};
const CLEAN_ROUTES = new Set(['/trade', '/markets', '/staking', '/profile', '/quantum', '/docs']);
function secure(response, request) {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v);
  headers.delete('Access-Control-Allow-Origin');
  const host = new URL(request.url).hostname;
  if (host.endsWith('.pages.dev')) headers.set('X-Robots-Tag', 'noindex, nofollow');
  const path = new URL(request.url).pathname;
  if (path === '/recovery' || path.startsWith('/recovery.') || path.startsWith('/recovery/'))
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  if (path.startsWith('/api/') && !path.startsWith('/api/gecko/')) headers.set('Cache-Control', 'no-store');
  else if (path === '/' || CLEAN_ROUTES.has(path) || path.endsWith('.html') || path.endsWith('.js'))
    headers.set('Cache-Control', 'no-cache');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
const json = (o, status = 200) => new Response(JSON.stringify(o),
  { status, headers: { 'Content-Type': 'application/json' } });

/* Per-route title/canonical/OG for crawlers: the SPA shell is identical
   for every clean route, so without this every route canonicalizes to
   the home page in static HTML. String replaces are anchored to the
   exact head tags in index.html; values are static, no user input. */
const ROUTE_META = {
  '/trade': { title: 'Trade — QELIUM Perp',
    desc: 'Trade perpetuals and spot on X Layer mainnet with quantum-password ML-DSA authorization before QELIUM releases orders.' },
  '/markets': { title: 'Markets — QELIUM Perp',
    desc: '30 perpetual markets on Orderly mainnet under broker qelium, live on X Layer mainnet (196) with real funds.' },
  '/docs': { title: 'Docs — QELIUM Perp',
    desc: 'How QELIUM Perp works: quantum identity, ML-DSA-signed intents, Orderly execution, deposits and withdrawals on X Layer mainnet.' },
  '/staking': { title: 'Staking — QELIUM Perp',
    desc: 'QELIUM staking is not live yet. No staking contract is deployed and nothing is accruing or being distributed through staking.' },
  '/quantum': { title: 'Quantum Gate — QELIUM Perp',
    desc: 'The QELIUM quantum gate: ML-DSA-65 device key, SLH-DSA root recovery, and password authorization before orders are released.' },
  '/profile': { title: 'Profile — QELIUM Perp',
    desc: 'Your QELIUM Quantum Account: identity, balances, deposit and withdraw on X Layer mainnet.' },
};
async function injectRouteMeta(response, path) {
  const meta = ROUTE_META[path];
  if (!meta || response.status !== 200) return response;
  if (!(response.headers.get('content-type') || '').includes('text/html')) return response;
  const url = 'https://qelium.xyz' + path;
  let html = await response.text();
  html = html
    .replace(/<title>[^<]*<\/title>/, () => '<title>' + meta.title + '</title>')
    .replace(/<link rel="canonical" href="[^"]*">/, () => '<link rel="canonical" href="' + url + '">')
    .replace(/<meta property="og:title" content="[^"]*">/, () => '<meta property="og:title" content="' + meta.title + '">')
    .replace(/<meta property="og:description" content="[^"]*">/, () => '<meta property="og:description" content="' + meta.desc + '">')
    .replace(/<meta property="og:url" content="[^"]*">/, () => '<meta property="og:url" content="' + url + '">')
    .replace(/<meta name="twitter:title" content="[^"]*">/, () => '<meta name="twitter:title" content="' + meta.title + '">')
    .replace(/<meta name="twitter:description" content="[^"]*">/, () => '<meta name="twitter:description" content="' + meta.desc + '">')
    .replace(/<meta name="description" content="[^"]*">/, () => '<meta name="description" content="' + meta.desc + '">');
  return new Response(html, { status: response.status, headers: response.headers });
}

const MAX_PROXY_BODY = 32768;
async function proxy(request, target) {
  const headers = new Headers();
  for (const h of ['content-type', 'orderly-timestamp', 'orderly-account-id', 'orderly-key', 'orderly-signature'])
    if (request.headers.get(h)) headers.set(h, request.headers.get(h));
  let body;
  if (!['GET', 'HEAD'].includes(request.method)) {
    body = await request.text();
    if (body.length > MAX_PROXY_BODY)
      return json({ ok: false, error: 'request body too large' }, 413);
  }
  const r = await fetch(target, { method: request.method, headers,
    signal: AbortSignal.timeout(20000), body });
  return new Response(r.body, { status: r.status,
    headers: { 'Content-Type': r.headers.get('content-type') || 'application/json' } });
}

/* ---- abuse controls for the public proxies ----
   Same-origin browser check (cross-site pages cannot use QELIUM as an
   open RPC/Orderly proxy), per-IP rate limits, RPC method allowlist
   (no raw-tx relay, no debug/trace/logs), batch + body caps. A determined
   non-browser client can forge headers, so rate limits are the real bound. */
function sameOrigin(request) {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') return false;
  const origin = request.headers.get('origin');
  if (origin) {
    try { if (new URL(origin).host !== new URL(request.url).host) return false; }
    catch { return false; }
  }
  return true;
}
/* Mutating proxy calls (POST/DELETE) must PROVE same-origin: a matching
   Origin header or Sec-Fetch-Site: same-origin. Headerless non-browser
   clients are rejected here; rate limits bound the rest. */
function mutatingSameOrigin(request) {
  if (!['POST', 'DELETE'].includes(request.method)) return sameOrigin(request);
  const origin = request.headers.get('origin');
  if (origin) {
    try { return new URL(origin).host === new URL(request.url).host; }
    catch { return false; }
  }
  return request.headers.get('sec-fetch-site') === 'same-origin';
}
const proxyHits = new Map();
function proxyRateLimited(request, bucket, limit) {
  const now = Date.now(), windowMs = 60000;
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const key = bucket + ':' + ip;
  const mine = (proxyHits.get(key) || []).filter(t => now - t < windowMs);
  if (mine.length >= limit) return true;
  mine.push(now); proxyHits.set(key, mine);
  if (proxyHits.size > 5000) proxyHits.clear();
  return false;
}
const RPC_ALLOW = new Set([
  'eth_call', 'eth_getCode', 'eth_getBalance', 'eth_chainId',
  'eth_blockNumber', 'eth_getTransactionCount', 'eth_getTransactionReceipt',
  'eth_getTransactionByHash', 'eth_estimateGas', 'eth_gasPrice',
  'eth_feeHistory', 'eth_maxPriorityFeePerGas',
  'net_version', 'web3_clientVersion',
]);
async function handleRpc(request) {
  if (!mutatingSameOrigin(request)) return json({ ok: false, error: 'cross-origin not allowed' }, 403);
  if (proxyRateLimited(request, 'rpc', 900))
    return json({ ok: false, error: 'rate limited — wait a minute and retry' }, 429);
  const text = await request.text();
  if (text.length > 262144) return json({ ok: false, error: 'rpc body too large' }, 413);
  let body;
  try { body = JSON.parse(text); } catch { return json({ ok: false, error: 'bad json' }, 400); }
  const calls = Array.isArray(body) ? body : [body];
  if (!calls.length || calls.length > 20)
    return json({ ok: false, error: 'rpc batch must be 1-20 calls' }, 400);
  for (const c of calls) {
    if (!c || typeof c.method !== 'string' || !RPC_ALLOW.has(c.method))
      return json({ ok: false, error: 'rpc method not allowed: ' + (c && c.method) }, 403);
  }
  // Public X Layer RPCs rate-limit shared egress IPs (observed 429 from
  // rpc.xlayer.tech via Cloudflare); fall through to the next endpoint on
  // 429/5xx/network error so browser reads keep working.
  let last = null;
  for (const rpc of RPCS) {
    try {
      const r = await fetch(rpc, { method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(20000), body: text });
      const bodyText = await r.text();
      last = new Response(bodyText, { status: r.status,
        headers: { 'Content-Type': 'application/json' } });
      if (r.status !== 429 && r.status < 500 && !/rate limit/i.test(bodyText)) return last;
    } catch { /* try next endpoint */ }
  }
  return last || json({ ok: false, error: 'all X Layer RPC endpoints unavailable' }, 502);
}

/* Path + method allowlist: exactly the calls the site makes. */
const ORDERLY_ALLOW = [
  [/^\/v1\/public\/futures$/, ['GET']],
  [/^\/v1\/tv\/history$/, ['GET']],
  [/^\/v1\/registration_nonce$/, ['GET']],
  [/^\/v1\/delegate_signer$/, ['POST']],
  [/^\/v1\/delegate_orderly_key$/, ['POST']],
  [/^\/v1\/client\/holding$/, ['GET']],
  [/^\/v1\/client\/remove_orderly_key$/, ['POST']],
  [/^\/v1\/client\/leverages$/, ['POST']],
  [/^\/v1\/positions$/, ['GET']],
  [/^\/v1\/orders$/, ['GET']],
  [/^\/v1\/order$/, ['POST', 'DELETE']],
  [/^\/v1\/algo\/orders$/, ['GET']],
  [/^\/v1\/algo\/order$/, ['POST', 'DELETE']],
  [/^\/v1\/settle_nonce$/, ['GET']],
  [/^\/v1\/delegate_settle_pnl$/, ['POST']],
  [/^\/v1\/withdraw_nonce$/, ['GET']],
  [/^\/v1\/delegate_withdraw_request$/, ['POST']],
];
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // www and apex are different origins (localStorage identity would
    // split); canonical host is the apex, path + query preserved.
    if (url.hostname === 'www.qelium.xyz') {
      const to = new URL(request.url);
      to.protocol = 'https:'; to.hostname = 'qelium.xyz'; to.port = '';
      return secure(Response.redirect(to.toString(), 301), request);
    }
    let response;
    if (url.pathname === '/api/health') {
      if (request.method !== 'GET') response = json({ ok: false, error: 'method not allowed' }, 405);
      else response = json({ ok: true, chainId: CHAIN_ID, mainnetLive: true, factory: FACTORY, broker: 'qelium' });
    }
    // Spot test chart/trades: allowlisted GeckoTerminal pool data proxy.
    else if (url.pathname.startsWith('/api/gecko/')) {
      const path = url.pathname.slice(11);
      if (request.method !== 'GET') response = json({ ok: false, error: 'method not allowed' }, 405);
      else if (!sameOrigin(request))
        response = json({ ok: false, error: 'cross-origin not allowed' }, 403);
      else if (!/^networks\/x-layer\/pools\/0x[0-9a-fA-F]{40,64}\/(ohlcv\/(minute|hour|day)|trades)$/.test(path))
        response = json({ ok: false, error: 'gecko path not allowed' }, 403);
      else if (proxyRateLimited(request, 'gecko', 300))
        response = json({ ok: false, error: 'rate limited' }, 429);
      else {
        // Validate query values, not just keys: aggregate/limit are small
        // bounded integers, currency/token are fixed enums. Anything else
        // (or an unknown parameter) is rejected instead of proxied.
        const GECKO_Q = { aggregate: /^(1|5|15)$/, limit: /^([1-9]|[1-9][0-9]|100)$/,
          currency: /^(token|usd)$/, token: /^(base|quote)$/ };
        let badQ = null;
        for (const [k, v] of url.searchParams)
          if (!GECKO_Q[k] || !GECKO_Q[k].test(v)) { badQ = k; break; }
        if (badQ) response = json({ ok: false, error: 'gecko query not allowed: ' + badQ }, 400);
        else {
        const q = new URLSearchParams();
        for (const k of ['aggregate', 'limit', 'currency', 'token'])
          if (url.searchParams.get(k)) q.set(k, url.searchParams.get(k));
        const target = 'https://api.geckoterminal.com/api/v2/' + path + (q.size ? '?' + q : '');
        // GeckoTerminal free tier rate-limits hard (429 from shared
        // Cloudflare egress observed live). Keep pool data at the edge for
        // 24h, serve fresh (<2 min) directly, otherwise refetch and fall
        // back to the stale copy on any upstream failure — chart/trades
        // must not go empty because of a 429.
        const cache = caches.default, cacheKey = new Request(target);
        const cached = await cache.match(cacheKey);
        const age = cached ? (Date.now() - Date.parse(cached.headers.get('date') || 0)) / 1000 : Infinity;
        if (cached && age < 120) response = cached;
        else {
          try { response = await proxy(request, target); } catch { response = null; }
          if (response && response.ok) {
            const h = new Headers(response.headers);
            h.set('Cache-Control', 'public, max-age=86400');
            h.set('date', new Date().toUTCString());
            response = new Response(response.body, { status: response.status, headers: h });
            await cache.put(cacheKey, response.clone());
          } else if (cached) response = cached;
          else if (!response) response = json({ ok: false, error: 'gecko unavailable' }, 502);
        }
        }
      }
    }
    // Browser CORS: proxy RPC + Orderly mainnet.
    else if (url.pathname === '/api/rpc') {
      if (request.method !== 'POST') response = json({ ok: false, error: 'method not allowed' }, 405);
      else response = await handleRpc(request);
    } else if (url.pathname.startsWith('/api/orderly/')) {
      const path = url.pathname.slice(12);
      const rule = ORDERLY_ALLOW.find(([re]) => re.test(path));
      if (!mutatingSameOrigin(request)) response = json({ ok: false, error: 'cross-origin not allowed' }, 403);
      else if (proxyRateLimited(request, 'orderly', 900))
        response = json({ ok: false, error: 'rate limited — wait a minute and retry' }, 429);
      else if (!rule) response = json({ ok: false, error: 'orderly path not allowed' }, 403);
      else if (!rule[1].includes(request.method)) response = json({ ok: false, error: 'method not allowed' }, 405);
      else response = await proxy(request, ORDERLY + path + url.search);
    } else if (url.pathname.startsWith('/api/')) response = json({ ok: false, error: 'not found' }, 404);
    else if (url.pathname === '/home' || url.pathname === '/home/') {
      const to = new URL(request.url); to.pathname = '/'; to.search = '';
      response = Response.redirect(to.toString(), 301);
    } else if (CLEAN_ROUTES.has(url.pathname.replace(/\/$/, '')) && url.pathname.endsWith('/')) {
      const to = new URL(request.url); to.pathname = url.pathname.replace(/\/$/, '');
      response = Response.redirect(to.toString(), 301);
    } else if (CLEAN_ROUTES.has(url.pathname)) {
      // Clean URL (no #): serve the SPA shell; client router reads pathname.
      const assetUrl = new URL(request.url); assetUrl.pathname = '/'; assetUrl.search = '';
      response = await injectRouteMeta(await env.ASSETS.fetch(new Request(assetUrl.toString(),
        { method: request.method, headers: request.headers })), url.pathname);
    } else response = await env.ASSETS.fetch(request);
    return secure(response, request);
  }
};
