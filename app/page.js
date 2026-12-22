import { createHash } from 'node:crypto';
import { PEOPLE, isOpen, revealLabel } from '../lib/people.js';
import { summarize } from '../lib/logic.js';
import { load } from '../lib/store.js';
import Form from './Form.js';

export const dynamic = 'force-dynamic';

const names = PEOPLE.map(p => p.name);
// Cups carry no names: order them by a hash of the secret tokens, stable but unguessable from the name list.
const cupOrder = PEOPLE.map((p, i) => [createHash('sha256').update(p.token).digest('hex'), i]).sort().map(([, i]) => i);

// Same word from several people (any case) becomes one chip with a count.
function words(items) {
  const m = new Map();
  for (const x of items) for (const w of x.d) {
    const k = w.toLowerCase(), o = m.get(k);
    m.set(k, { w: o?.w ?? w, n: (o?.n ?? 0) + 1 });
  }
  return [...m.values()].sort((a, b) => b.n - a.n);
}

const Header = ({ title = 'Оны шилдэг 2026', children }) => (
  <header><div><h1>{title}</h1><p>{children}</p></div></header>
);

export default async function Page({ searchParams }) {
  const { t } = await searchParams;
  const subs = await load(), s = summarize(subs, names, isOpen());

  if (t) {
    const me = PEOPLE.findIndex(p => p.token === t);
    if (me < 0) return <Header>Энэ линк буруу байна. Илгээсэн хүнээсээ дахин асуугаарай.</Header>;
    if (s.results) return <Header>Хариултууд нээгдлээ! <a href="/">Үр дүнг харах →</a></Header>;
    return (
      <>
        <Header title={`Сайн уу, ${names[me]}!`}>
          Энэ жилийг дүгнээд найз бүрээ 2 үгээр тодорхойлж, яагаад гэдгээ бичээрэй. Хэн юу бичсэнийг хэн ч мэдэхгүй. Хариултууд {revealLabel}-нд нээгдэх хүртэл дахин орж засаж болно.
        </Header>
        <main><Form token={t} me={me} names={names} mine={subs[me]} progress={`${s.done.length}/${s.total} хүн бөглөсөн`} /></main>
      </>
    );
  }

  if (!s.results) return (
    <>
      <Header>{s.done.length}/{s.total} хүн бөглөсөн. Хариултууд {revealLabel}-нд нээгдэнэ.</Header>
      <main><ul className="people">{names.map(n => <li key={n} className={s.done.includes(n) ? 'ok' : ''}>{n}{s.done.includes(n) && ' ✓'}</li>)}</ul></main>
    </>
  );

  return (
    <>
      <Header>Энэ жил бид бие биенээ ингэж харсан. Аль аяга хэнийх вэ, таагаарай!</Header>
      <main className="cups">
        {cupOrder.map((i, n) => (
          <article key={n}>
            <div className="mug">
              <h2>№ {n + 1}</h2>
              <ul className="words">{words(s.results[i].items).map(x => <li key={x.w}>{x.w}{x.n > 1 && <b>×{x.n}</b>}</li>)}</ul>
            </div>
            <details>
              <summary>Яагаад гэвэл…</summary>
              <ol>{s.results[i].items.map((x, k) => <li key={k}><b>{x.d.join(' · ')}</b>{x.why}</li>)}</ol>
            </details>
          </article>
        ))}
      </main>
    </>
  );
}
