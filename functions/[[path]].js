// /api/member/*  (new file). Membership, referrals and campaigns for signed-in IBJers.
import { json, sessionCustomer, achievements, recordEvent, listCampaigns, joinCampaign, referralOverview, isNotInstalled } from '../../_lib/member.js';

export async function onRequest(ctx) {
  const { request, env } = ctx;
  if (!env.DB) return json({ error: 'The database is not connected yet.' }, 503);
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '');
  const m = request.method;
  try {
    const me = await sessionCustomer(request, env);
    if (!me) return json({ error: 'Please sign in.' }, 401);
    if (m === 'GET' && path === '/api/member/achievements') return json(await achievements(env, me));
    if (m === 'GET' && path === '/api/member/referrals') return json(await referralOverview(env, me, url.origin));
    if (m === 'GET' && path === '/api/member/campaigns') return json({ campaigns: await listCampaigns(env, me) });
    if (m === 'POST') {
      if (!(request.headers.get('content-type') || '').includes('application/json')) return json({ error: 'Unsupported request' }, 415);
      const body = await request.json().catch(() => ({}));
      if (path === '/api/member/event') { const r = await recordEvent(env, me, body); return json(r.error ? { error: r.error } : { ok: true, counted: r.counted }, r.status); }
      if (path === '/api/member/campaign-join') { const r = await joinCampaign(env, me, body && body.id); return json(r.error ? { error: r.error } : { ok: true, firstTime: r.firstTime }, r.status); }
    }
    return json({ error: 'Not found' }, 404);
  } catch (e) {
    if (isNotInstalled(e)) return json({ error: 'Membership tables are not installed yet.', code: 'not_installed' }, 503);
    console.error('member api:', e && e.message);
    return json({ error: 'Something went wrong. Please try again.' }, 500);
  }
}
