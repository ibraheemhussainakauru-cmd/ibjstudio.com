// /r/CODE  (new file). A member's referral link. Remembers the visit for 30 days, then sends the visitor on.
// Optional ?to=/p/some-product sends the visitor to a product page instead of the home page (same-site paths only).
import { recordClick } from '../_lib/member.js';

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const code = decodeURIComponent(url.pathname.replace(/^\/r\//, '').replace(/\/+$/, ''));
  let to = url.searchParams.get('to') || '/';
  if (!/^\/(?!\/)[A-Za-z0-9\/_\-.~%?=&#]*$/.test(to) || to.length > 200) to = '/';
  const headers = { location: to, 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'no-referrer' };
  try {
    if (env.DB) { const c = await recordClick(env, code, request); if (c) headers['set-cookie'] = c.cookie; }
  } catch (e) { console.error('ref click:', e && e.message); }
  return new Response(null, { status: 302, headers });
}
