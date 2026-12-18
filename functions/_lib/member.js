// IBJSTUDIO membership, referral and ledger logic (Phase 1).
// New file. It only reads the existing orders/customers tables and writes to the new m_* tables.

export const VCOOKIE = 'ibj_vault';   // existing Vault session cookie (read only)
export const RCOOKIE = 'ibj_ref';     // referral cookie set by /r/CODE
export const HOLD_DAYS = 5;           // commissions stay pending for 5 days after payment
export const CLICK_DAYS = 30;         // a referral link stays valid for 30 days
export const QUALIFY_CENTS = 5000;    // referred customer's cumulative qualifying spending: $50
export const REFERRER_BP = 1500;      // 15% on IBJSTUDIO-owned products
const DAY = 864e5;

const enc = new TextEncoder();
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
export const sha256 = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
export const rand = (n = 16) => hex(crypto.getRandomValues(new Uint8Array(n)));
export const json = (d, s = 200, h = {}) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...h } });
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);

/* ---------------- levels and activities (configuration) ---------------- */
export const LEVEL_ORDER = ['classic', 'futuristic', 'royal', 'favorite'];

export const ACTIVITY_DEFS = {
  id_download: { label: 'Generate and download your IBJer ID', how: 'Open My IBJer ID and tap "Download card (PNG)".' },
  id_share: { label: 'Share your IBJer ID', how: 'Open My IBJer ID and tap "Share" (the Share button appears on phones and browsers that support sharing).' },
  map_signature: { label: 'Create and save a Map Signature', how: 'Open My Map Signature, add yours on the IBJers World Map and keep it there. Taking part is optional, but it is needed to progress.' },
  id_share_futuristic: { label: 'Share your Futuristic membership ID', how: 'Once you reach Futuristic, open My IBJer ID and tap "Share".' },
  id_share_royal: { label: 'Share your Royal membership ID', how: 'Once you reach Royal, open My IBJer ID and tap "Share".' },
  id_share_favorite: { label: 'Share your IBJSTUDIO Favorite membership ID', how: 'Once you reach IBJSTUDIO Favorite, open My IBJer ID and tap "Share".' },
  campaign: { label: 'Take part in an official IBJSTUDIO campaign', how: 'Join a campaign from My Achievements when one is open. There are no open campaigns right now.' },
  product_share: { label: 'Share an IBJSTUDIO product or Marketplace product link', how: 'Open My Referrals, choose a product and tap "Share link".' },
  map_shared: { label: 'Maintain and share your Map Signature', how: 'Keep your signature on the map, then open My Map Signature and tap "Share my signature".' },
  referral_share: { label: 'Share your personal referral link', how: 'Open My Referrals and tap "Share" or "Copy link" on your referral link.' },
};
// [activity key, optional level-specific label]. A key that appears at several levels is completed once and carries over.
export const LEVEL_ACTIVITIES = {
  classic: [['id_download'], ['id_share'], ['map_signature', 'Create and save a Map Signature']],
  futuristic: [['id_share_futuristic'], ['map_signature', 'Share or maintain your Map Signature'], ['campaign']],
  royal: [['id_share_royal'], ['map_signature', 'Maintain your Map Signature'], ['campaign'], ['product_share']],
  favorite: [['id_share_favorite'], ['map_shared'], ['campaign'], ['product_share'], ['referral_share']],
};

const needTables = (e) => /no such table/i.test(String(e && e.message));
export const isNotInstalled = needTables;

/* ---------------- session (same cookie the Vault already uses) ---------------- */
export async function sessionCustomer(request, env) {
  const m = (request.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + VCOOKIE + '=([a-f0-9]{64})'));
  if (!m) return null;
  const s = await env.DB.prepare('SELECT s.customer_id AS id,c.email AS email,c.created_at AS created_at FROM vault_sessions s JOIN customers c ON c.id=s.customer_id WHERE s.th=? AND s.exp>?').bind(await sha256(m[1]), Date.now()).first();
  return s ? { id: s.id, email: s.email, created_at: s.created_at } : null;
}

/* ---------------- metrics ---------------- */
async function loadRules(env) {
  const rows = (await env.DB.prepare('SELECT * FROM m_level_rules ORDER BY rank').all()).results;
  return rows.map((r) => ({ ...r }));
}

export async function loadMetrics(env, cust, now = Date.now()) {
  const q = (sql, ...b) => env.DB.prepare(sql).bind(...b);
  const ord = await q("SELECT COUNT(*) AS n, COALESCE(SUM(ROUND(usd_total*100)),0) AS cents FROM orders WHERE email=? AND status='paid'", cust.email).first();
  // Referral earnings that are past the hold period and still backed by a paid order count towards qualifying spending (once, never as purchases).
  const comm = await q("SELECT COALESCE(SUM(l.amount_cents),0) AS c FROM m_ledger l JOIN orders o ON o.ref=l.order_ref WHERE l.customer_id=? AND l.kind='referral_commission' AND l.status='pending' AND l.available_at<=? AND o.status='paid'", cust.id, now).first();
  const evs = (await q('SELECT type,level FROM m_events WHERE customer_id=?', cust.id).all()).results;
  const events = new Set();
  evs.forEach((e) => { events.add(e.type); if (e.level) events.add(e.type + ':' + e.level); });
  const sig = await q('SELECT 1 AS x FROM map_signatures WHERE customer_id=? AND hidden=0', cust.id).first();
  const camp = await q('SELECT COUNT(*) AS n FROM m_campaign_entries e JOIN m_campaigns c ON c.id=e.campaign_id WHERE e.customer_id=?', cust.id).first();
  const refs = await q("SELECT COUNT(*) AS n FROM m_referrals WHERE referrer_id=? AND status='qualified'", cust.id).first();
  const rev = await q("SELECT COUNT(*) AS n FROM m_contributions WHERE customer_id=? AND type='product_review'", cust.id).first();
  const com = await q("SELECT COUNT(*) AS n FROM m_contributions WHERE customer_id=? AND type='community'", cust.id).first();
  const idr = await q('SELECT code,founding,created_at FROM ibj_ids WHERE customer_id=?', cust.id).first();
  return {
    purchases: ord.n,
    purchaseCents: ord.cents,
    commissionCents: comm.c,
    spendCents: ord.cents + comm.c,
    ageDays: Math.max(0, Math.floor((now - cust.created_at) / DAY)),
    events, signature: !!sig, campaigns: camp.n, referrals: refs.n, reviews: rev.n, contributions: com.n,
    ibj: idr ? { code: idr.code, founding: !!idr.founding, created_at: idr.created_at } : null,
  };
}

export function doneKeys(m) {
  const d = new Set(), ev = m.events;
  if (ev.has('id_download')) d.add('id_download');
  if (ev.has('id_share')) d.add('id_share');
  if (m.signature) d.add('map_signature');
  ['futuristic', 'royal', 'favorite'].forEach((L) => { if (ev.has('id_share:' + L)) d.add('id_share_' + L); });
  if (m.campaigns > 0) d.add('campaign');
  if (ev.has('product_share')) d.add('product_share');
  if (m.signature && ev.has('map_share')) d.add('map_shared');
  if (ev.has('referral_share')) d.add('referral_share');
  return d;
}

// Everything needed to ENTER rules[i]. All requirements must be met at the same time.
export function requirementsFor(rules, i, m, done) {
  const r = rules[i], rows = [];
  rows.push({ key: 'purchases', label: 'Successful purchases', have: m.purchases, need: r.min_purchases, unit: '', done: m.purchases >= r.min_purchases });
  if (r.min_spend_usd == null) rows.push({ key: 'spend', label: 'Qualifying spending', have: m.spendCents / 100, need: null, unit: '$', done: false, pending: true });
  else rows.push({ key: 'spend', label: 'Qualifying spending', have: m.spendCents / 100, need: r.min_spend_usd, unit: '$', done: m.spendCents / 100 >= r.min_spend_usd });
  if (r.min_days == null) rows.push({ key: 'days', label: 'Account age (days)', have: m.ageDays, need: null, unit: '', done: false, pending: true });
  else rows.push({ key: 'days', label: 'Account age (days)', have: m.ageDays, need: r.min_days, unit: '', done: m.ageDays >= r.min_days });
  if (i > 0) {
    const need = new Set();
    for (let j = 0; j < i; j++) LEVEL_ACTIVITIES[rules[j].level].forEach((a) => need.add(a[0]));
    const left = [...need].filter((k) => !done.has(k));
    rows.push({ key: 'activities', label: 'Membership activities', have: need.size - left.length, need: need.size, unit: '', done: left.length === 0 });
  }
  if (r.min_referrals) rows.push({ key: 'referrals', label: 'Successful referrals', have: m.referrals, need: r.min_referrals, unit: '', done: m.referrals >= r.min_referrals });
  if (r.min_reviews) rows.push({ key: 'reviews', label: 'Verified product reviews', have: m.reviews, need: r.min_reviews, unit: '', done: m.reviews >= r.min_reviews });
  if (r.min_contributions) rows.push({ key: 'contributions', label: 'Community contributions', have: m.contributions, need: r.min_contributions, unit: '', done: m.contributions >= r.min_contributions });
  return rows;
}

// Highest level whose requirements are ALL met. Stops at the first level that is not met.
export function computeLevelIndex(rules, m) {
  const done = doneKeys(m);
  let idx = -1;
  for (let i = 0; i < rules.length; i++) {
    if (requirementsFor(rules, i, m, done).every((x) => x.done)) idx = i; else break;
  }
  return idx;
}

async function syncProfileLevel(env, customerId, level) {
  // Only change the level printed on the card when a card design exists for that level, so a card never goes blank.
  const t = await env.DB.prepare('SELECT 1 AS x FROM card_templates WHERE level=? AND active=1 LIMIT 1').bind(level).first();
  if (!t) return false;
  await env.DB.prepare('INSERT INTO member_profiles(customer_id,level,updated_at) VALUES(?,?,?) ON CONFLICT(customer_id) DO UPDATE SET level=excluded.level,updated_at=excluded.updated_at').bind(customerId, level, Date.now()).run();
  return true;
}

// Works out the member's level, saves an upgrade if they earned one (levels never go down) and returns the details.
export async function currentLevel(env, cust, { persist = true, now = Date.now() } = {}) {
  const rules = await loadRules(env);
  const m = await loadMetrics(env, cust, now);
  const idx = computeLevelIndex(rules, m);
  const stored = await env.DB.prepare('SELECT level FROM m_member_levels WHERE customer_id=?').bind(cust.id).first();
  const storedIdx = stored ? rules.findIndex((r) => r.level === stored.level) : -1;
  const finalIdx = Math.max(idx, storedIdx);
  if (persist && finalIdx > storedIdx && finalIdx >= 0) {
    const L = rules[finalIdx].level;
    await env.DB.prepare('INSERT INTO m_member_levels(customer_id,level,since) VALUES(?,?,?) ON CONFLICT(customer_id) DO UPDATE SET level=excluded.level,since=excluded.since').bind(cust.id, L, now).run();
    await env.DB.prepare('INSERT INTO m_level_history(customer_id,level,at) VALUES(?,?,?)').bind(cust.id, L, now).run();
    await syncProfileLevel(env, cust.id, L).catch(() => {});
  }
  return { rules, m, index: finalIdx, level: finalIdx >= 0 ? rules[finalIdx].level : null };
}

/* ---------------- My Achievements ---------------- */
export async function achievements(env, cust) {
  const { rules, m, index, level } = await currentLevel(env, cust);
  const done = doneKeys(m);
  const levels = rules.map((r, i) => ({
    level: r.level, label: r.label, rank: r.rank, minPurchases: r.min_purchases, maxPurchases: r.max_purchases,
    reached: i <= index, current: i === index,
    requirements: requirementsFor(rules, i, m, done).map((x) => ({ ...x, done: i <= index ? true : x.done })),
    activities: LEVEL_ACTIVITIES[r.level].map((a) => ({ key: a[0], label: a[1] || ACTIVITY_DEFS[a[0]].label, how: ACTIVITY_DEFS[a[0]].how, done: done.has(a[0]) })),
  }));
  const nextIdx = index + 1 < rules.length ? index + 1 : -1;
  let next = null;
  if (nextIdx >= 0 && index >= 0) {
    const reqs = requirementsFor(rules, nextIdx, m, done);
    next = { level: rules[nextIdx].level, label: rules[nextIdx].label, requirements: reqs, ready: reqs.every((x) => x.done), waitingOnRules: reqs.some((x) => x.pending) };
  }
  const open = (await env.DB.prepare('SELECT COUNT(*) AS n FROM m_campaigns WHERE active=1 AND starts_at<=? AND ends_at>=?').bind(Date.now(), Date.now()).first()).n;
  return {
    level, levelLabel: index >= 0 ? rules[index].label : null, founding: !!(m.ibj && m.ibj.founding), hasId: !!m.ibj,
    metrics: { purchases: m.purchases, spendUsd: m.spendCents / 100, purchasesUsd: m.purchaseCents / 100, referralEarningsUsd: m.commissionCents / 100, ageDays: m.ageDays, referrals: m.referrals, reviews: m.reviews, contributions: m.contributions },
    levels, next, openCampaigns: open,
  };
}

/* ---------------- events (official website actions) ---------------- */
const EVENT_TYPES = new Set(['id_download', 'id_share', 'product_share', 'referral_share', 'map_share']);
export async function recordEvent(env, cust, body) {
  const type = clean(body && body.type, 30);
  if (!EVENT_TYPES.has(type)) return { status: 400, error: 'Unknown action.' };
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM m_events WHERE customer_id=? AND created_at>?').bind(cust.id, Date.now() - 36e5).first();
  if (recent.n >= 40) return { status: 429, error: 'Too many actions. Please try again later.' };
  let level = '', ref = '';
  if (type === 'id_download' || type === 'id_share') {
    const has = await env.DB.prepare('SELECT 1 AS x FROM ibj_ids WHERE customer_id=?').bind(cust.id).first();
    if (!has) return { status: 400, error: 'You need your IBJer ID first.' };
    if (type === 'id_share') level = (await currentLevel(env, cust, { persist: false })).level || '';
  } else if (type === 'product_share') {
    ref = clean(body.ref, 80);
    if (!/^[A-Za-z0-9_-]{1,80}$/.test(ref)) return { status: 400, error: 'Choose a product to share.' };
  } else if (type === 'referral_share') {
    const c = await env.DB.prepare('SELECT 1 AS x FROM referral_codes WHERE customer_id=?').bind(cust.id).first();
    if (!c) return { status: 400, error: 'You do not have a referral link yet.' };
  } else if (type === 'map_share') {
    const s = await env.DB.prepare('SELECT 1 AS x FROM map_signatures WHERE customer_id=? AND hidden=0').bind(cust.id).first();
    if (!s) return { status: 400, error: 'Add your Map Signature first.' };
  }
  const r = await env.DB.prepare('INSERT OR IGNORE INTO m_events(customer_id,type,level,ref,created_at) VALUES(?,?,?,?,?)').bind(cust.id, type, level, ref, Date.now()).run();
  return { status: 200, counted: r.meta.changes > 0 };
}

/* ---------------- campaigns ---------------- */
export async function listCampaigns(env, cust) {
  const now = Date.now();
  const rows = (await env.DB.prepare('SELECT id,title,description,starts_at,ends_at FROM m_campaigns WHERE active=1 AND starts_at<=? AND ends_at>=? ORDER BY ends_at').bind(now, now).all()).results;
  const mine = new Set((await env.DB.prepare('SELECT campaign_id FROM m_campaign_entries WHERE customer_id=?').bind(cust.id).all()).results.map((r) => r.campaign_id));
  return rows.map((r) => ({ id: r.id, title: r.title, description: r.description, endsAt: r.ends_at, joined: mine.has(r.id) }));
}
export async function joinCampaign(env, cust, id) {
  id = clean(id, 80);
  const now = Date.now();
  const c = await env.DB.prepare('SELECT id FROM m_campaigns WHERE id=? AND active=1 AND starts_at<=? AND ends_at>=?').bind(id, now, now).first();
  if (!c) return { status: 404, error: 'That campaign is not open.' };
  const has = await env.DB.prepare('SELECT 1 AS x FROM ibj_ids WHERE customer_id=?').bind(cust.id).first();
  if (!has) return { status: 400, error: 'You need your IBJer ID first.' };
  const r = await env.DB.prepare('INSERT OR IGNORE INTO m_campaign_entries(campaign_id,customer_id,created_at) VALUES(?,?,?)').bind(id, cust.id, now).run();
  return { status: 200, joined: true, firstTime: r.meta.changes > 0 };
}

/* ---------------- referrals ---------------- */
const maskEmail = (e) => { const [a, d] = String(e).split('@'); return (a ? a[0] : '?') + '***@' + (d || ''); };
export const cents = (usd) => Math.round(Number(usd) * 100);

export async function recordClick(env, code, request) {
  code = clean(code, 20).toUpperCase();
  if (!/^IBJ-[0-9A-F]{6}$/.test(code)) return null;
  const row = await env.DB.prepare('SELECT customer_id FROM referral_codes WHERE code=?').bind(code).first();
  if (!row) return null;
  const ip = await sha256('ibj-ref:' + (request.headers.get('CF-Connecting-IP') || '0.0.0.0'));
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM m_ref_clicks WHERE ip_hash=? AND created_at>?').bind(ip, Date.now() - 36e5).first();
  if (recent.n >= 60) return null;
  const token = rand(32);
  await env.DB.prepare('INSERT INTO m_ref_clicks(th,code,referrer_id,created_at,ip_hash) VALUES(?,?,?,?,?)').bind(await sha256(token), code, row.customer_id, Date.now(), ip).run();
  return { token, cookie: `${RCOOKIE}=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${CLICK_DAYS * 86400}` };
}

// Runs right after a checkout is created: attach the visitor's referral link (if still valid) to that order.
export async function memberOnCheckout(env, request, orderRef, now = Date.now()) {
  const m = (request.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + RCOOKIE + '=([a-f0-9]{64})'));
  if (!m) return false;
  const th = await sha256(m[1]);
  const click = await env.DB.prepare('SELECT referrer_id,created_at FROM m_ref_clicks WHERE th=?').bind(th).first();
  if (!click || now - click.created_at > CLICK_DAYS * DAY) return false;
  const order = await env.DB.prepare('SELECT email FROM orders WHERE ref=?').bind(orderRef).first();
  if (!order) return false;
  const refr = await env.DB.prepare('SELECT email FROM customers WHERE id=?').bind(click.referrer_id).first();
  if (!refr || refr.email === order.email) return false; // no self-referrals
  const r = await env.DB.prepare('INSERT OR IGNORE INTO m_order_attr(order_ref,referrer_id,th,created_at) VALUES(?,?,?,?)').bind(orderRef, click.referrer_id, th, now).run();
  return r.meta.changes > 0;
}

// Runs after a payment is confirmed. Safe to run many times for the same order.
export async function memberOnPaid(env, orderRef, now = Date.now()) {
  const order = await env.DB.prepare("SELECT ref,email,usd_total,created_at,paid_at,status FROM orders WHERE ref=?").bind(orderRef).first();
  if (!order || order.status !== 'paid') return { skipped: 'not_paid' };
  const buyer = await env.DB.prepare('SELECT id,email FROM customers WHERE email=?').bind(order.email).first();
  if (!buyer) return { skipped: 'no_customer' };

  // 1) turn an attached referral link into a referral relationship (first attributed purchase only)
  let rel = await env.DB.prepare('SELECT * FROM m_referrals WHERE referred_id=?').bind(buyer.id).first();
  if (!rel) {
    const attr = await env.DB.prepare('SELECT referrer_id FROM m_order_attr WHERE order_ref=?').bind(orderRef).first();
    if (attr && attr.referrer_id !== buyer.id) {
      const mutual = await env.DB.prepare('SELECT 1 AS x FROM m_referrals WHERE referrer_id=? AND referred_id=?').bind(buyer.id, attr.referrer_id).first();
      if (!mutual) {
        await env.DB.prepare("INSERT OR IGNORE INTO m_referrals(referrer_id,referred_id,first_order_ref,status,created_at) VALUES(?,?,?,'pending',?)").bind(attr.referrer_id, buyer.id, orderRef, now).run();
        rel = await env.DB.prepare('SELECT * FROM m_referrals WHERE referred_id=?').bind(buyer.id).first();
      }
    }
  }
  if (!rel) return { referral: false };

  // 2) qualify once the referred customer's cumulative qualifying spending reaches $50
  const first = await env.DB.prepare('SELECT created_at FROM orders WHERE ref=?').bind(rel.first_order_ref).first();
  const since = first ? first.created_at : rel.created_at;
  const spend = await env.DB.prepare("SELECT COALESCE(SUM(ROUND(usd_total*100)),0) AS c FROM orders WHERE email=? AND status='paid' AND created_at>=?").bind(buyer.email, since).first();
  if (rel.status !== 'qualified' && spend.c >= QUALIFY_CENTS) {
    await env.DB.prepare("UPDATE m_referrals SET status='qualified',qualified_at=? WHERE id=? AND status!='qualified'").bind(now, rel.id).run();
    rel = { ...rel, status: 'qualified' };
  }
  if (rel.status !== 'qualified') return { referral: true, qualified: false, spendCents: spend.c };

  // 3) commission on every eligible purchase by the referred customer (15% for IBJSTUDIO products)
  const orders = (await env.DB.prepare("SELECT ref,usd_total,created_at,paid_at FROM orders WHERE email=? AND status='paid' AND created_at>=? ORDER BY created_at").bind(buyer.email, since).all()).results;
  let added = 0;
  for (const o of orders) {
    const base = cents(o.usd_total), amt = Math.round(base * REFERRER_BP / 10000);
    const r = await env.DB.prepare("INSERT OR IGNORE INTO m_ledger(customer_id,kind,order_ref,referral_id,base_cents,rate_bp,amount_cents,status,available_at,created_at) VALUES(?,?,?,?,?,?,?,'pending',?,?)").bind(rel.referrer_id, 'referral_commission', o.ref, rel.id, base, REFERRER_BP, amt, (o.paid_at || o.created_at) + HOLD_DAYS * DAY, now).run();
    added += r.meta.changes;
  }
  return { referral: true, qualified: true, commissionsAdded: added };
}

// For refunds, reversals and fraud. Marks the commission for that order as reversed. Call this from the refund process.
export async function reverseOrder(env, orderRef, reason = 'reversed') {
  const r = await env.DB.prepare("UPDATE m_ledger SET status='reversed',note=? WHERE order_ref=? AND status='pending'").bind(String(reason).slice(0, 200), orderRef).run();
  return r.meta.changes;
}

export async function referralOverview(env, cust, origin) {
  let code = (await env.DB.prepare('SELECT code FROM referral_codes WHERE customer_id=?').bind(cust.id).first());
  code = code ? code.code : null;
  const now = Date.now();
  const rels = (await env.DB.prepare('SELECT r.id,r.status,r.created_at,r.qualified_at,c.email AS email FROM m_referrals r JOIN customers c ON c.id=r.referred_id WHERE r.referrer_id=? ORDER BY r.created_at DESC LIMIT 200').bind(cust.id).all()).results;
  const clicks = (await env.DB.prepare('SELECT COUNT(*) AS n FROM m_ref_clicks WHERE referrer_id=?').bind(cust.id).first()).n;
  const led = (await env.DB.prepare("SELECT l.id,l.order_ref,l.base_cents,l.rate_bp,l.amount_cents,l.status,l.available_at,l.created_at,l.referral_id,o.status AS ostatus FROM m_ledger l LEFT JOIN orders o ON o.ref=l.order_ref WHERE l.customer_id=? AND l.kind='referral_commission' ORDER BY l.created_at DESC LIMIT 300").bind(cust.id).all()).results;
  let pending = 0, available = 0, reversed = 0;
  const history = led.map((l) => {
    let status = l.status;
    if (status === 'pending' && l.ostatus !== 'paid') status = 'reversed';
    else if (status === 'pending') status = l.available_at <= now ? 'available' : 'pending';
    if (status === 'pending') pending += l.amount_cents; else if (status === 'available') available += l.amount_cents; else if (status === 'reversed') reversed += l.amount_cents;
    return { orderRef: l.order_ref.slice(0, 12), base: l.base_cents / 100, rate: l.rate_bp / 100, amount: l.amount_cents / 100, status, availableAt: l.available_at, at: l.created_at };
  });
  const qualified = rels.filter((r) => r.status === 'qualified').length;
  return {
    code, link: code ? `${origin}/r/${code}` : null, clicks,
    totals: { referrals: rels.length, successful: qualified, pending: rels.length - qualified },
    earnings: { pending: pending / 100, available: available / 100, reversed: reversed / 100, total: (pending + available) / 100 },
    referrals: rels.map((r) => ({ who: maskEmail(r.email), status: r.status === 'qualified' ? 'successful' : 'pending', joinedAt: r.created_at, qualifiedAt: r.qualified_at })),
    history, rules: { ratePercent: REFERRER_BP / 100, holdDays: HOLD_DAYS, linkDays: CLICK_DAYS, qualifyUsd: QUALIFY_CENTS / 100 },
  };
}
