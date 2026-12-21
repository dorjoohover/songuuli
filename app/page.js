import { PEOPLE } from '../lib/people.js';
import { summarize } from '../lib/logic.js';
import { load } from '../lib/store.js';
import Form from './Form.js';

export const dynamic = 'force-dynamic';

const names = PEOPLE.map(p => p.name);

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
  const subs = await load(), s = summarize(subs, names);

  if (t) {
    const me = PEOPLE.findIndex(p => p.token === t);
    if (me < 0) return <Header>Энэ линк буруу байна. Илгээсэн хүнээсээ дахин асуугаарай.</Header>;
    if (s.results) return <Header>Бүгд бөглөж дууссан! <a href="/">Үр дүнг харах →</a></Header>;
    return (
      <>
        <Header title={`Сайн уу, ${names[me]}!`}>
          Энэ жилийг дүгнээд найз бүрээ 2 үгээр тодорхойлж, яагаад гэдгээ бичээрэй. Хэн юу бичсэнийг хэн ч мэдэхгүй. Хадгалсны дараа ч дахин орж засаж болно.
        </Header>
        <main><Form token={t} me={me} names={names} mine={subs[me]} progress={`${s.done.length}/${s.total} хүн бөглөсөн`} /></main>
      </>
    );
  }

  if (!s.results) return (
    <>
      <Header>{s.done.length}/{s.total} хүн бөглөсөн. Бүгд бөглөсний дараа энд хариултууд гарна.</Header>
      <main><ul className="people">{names.map(n => <li key={n} className={s.done.includes(n) ? 'ok' : ''}>{n}{s.done.includes(n) && ' ✓'}</li>)}</ul></main>
    </>
  );

  return (
    <>
      <Header>Энэ жил бид бие биенээ ингэж харсан. Хэн юу бичсэн нь нууц хэвээр.</Header>
      <main className="cups">
        {s.results.map(p => (
          <article key={p.name}>
            <div className="mug">
              <h2>{p.name}</h2>
              <ul className="words">{words(p.items).map(x => <li key={x.w}>{x.w}{x.n > 1 && <b>×{x.n}</b>}</li>)}</ul>
            </div>
            <details>
              <summary>Яагаад гэвэл…</summary>
              <ol>{p.items.map((x, i) => <li key={i}><b>{x.d.join(' · ')}</b>{x.why}</li>)}</ol>
            </details>
          </article>
        ))}
      </main>
    </>
  );
}
