export const MAX_D = 40, MAX_WHY = 300;

const txt = (v, max) => {
  const s = typeof v === 'string' ? v.trim() : '';
  if (!s) throw new Error('Бүх талбарыг бөглөнө үү');
  if (s.length > max) throw new Error(`Хэт урт байна (${max} тэмдэгтээс ихгүй)`);
  return s;
};

// Untrusted request body -> { [targetIndex]: { d: [str, str], why: str } } for everyone except `me`.
export function clean(body, me, n) {
  const out = {};
  for (let i = 0; i < n; i++) {
    if (i === me) continue;
    const a = body?.[i] ?? {};
    out[i] = { d: [txt(a.d?.[0], MAX_D), txt(a.d?.[1], MAX_D)], why: txt(a.why, MAX_WHY) };
  }
  return out;
}

// Results only once `open` (reveal day), from whoever submitted; sorted by full content (ties too) so order never reveals the author.
export function summarize(subs, names, open) {
  const done = names.filter((_, i) => subs[i]);
  const out = { total: names.length, done };
  if (!open) return out;
  out.results = names.map((name, t) => ({
    name,
    items: subs.filter((s, i) => s && i !== t).map(s => s[t]).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b))),
  }));
  return out;
}
