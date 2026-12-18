// Connects referral tracking to the EXISTING checkout and payment code without editing it.
// It only watches three requests and never changes their responses. Any failure here is logged and ignored,
// so it can never block a customer's payment.
import { memberOnCheckout, memberOnPaid } from '../_lib/member.js';

export async function onRequest(ctx) {
  const { request, env } = ctx;
  const url = new URL(request.url);
  const p = url.pathname.replace(/\/+$/, '');
  const m = request.method;
  const watched = (m === 'POST' && (p === '/api/checkout' || p === '/api/webhook')) || (m === 'GET' && p === '/api/verify');
  if (!watched) return ctx.next();
  let hookBody = null;
  if (p === '/api/webhook') { try { hookBody = await request.clone().text(); } catch { /* ignore */ } }
  const res = await ctx.next();
  try {
    if (!env.DB || res.status !== 200) return res;
    if (p === '/api/checkout') {
      const j = await res.clone().json().catch(() => null);
      if (j && j.ok && j.reference) await memberOnCheckout(env, request, j.reference);
    } else if (p === '/api/verify') {
      const j = await res.clone().json().catch(() => null);
      if (j && j.status === 'paid' && j.reference) await memberOnPaid(env, j.reference);
    } else if (hookBody) {
      const ev = JSON.parse(hookBody);
      const ref = ev && ev.data && ev.data.reference;
      if (ev && ev.event === 'charge.success' && ref) await memberOnPaid(env, String(ref));
    }
  } catch (e) { console.error('member hook:', e && e.message); }
  return res;
}
