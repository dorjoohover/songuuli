import { ADMIN_TOKEN, PEOPLE } from '../lib/people.js';
import { shuffle, summarize } from '../lib/logic.js';
import { isOpen, load } from '../lib/store.js';
import { toggleOpen } from './actions.js';
import Form from './Form.js';

export const dynamic = 'force-dynamic';

const names = PEOPLE.map(p => p.name);

// Same word from several people (any case) becomes one chip with a count; ties in random order.
function words(items) {
  const m = new Map();
  for (const x of items) for (const w of x.d) {
    const k = w.toLowerCase(), o = m.get(k);
    m.set(k, { w: o?.w ?? w, n: (o?.n ?? 0) + 1 });
  }
  return shuffle([...m.values()]).sort((a, b) => b.n - a.n);
}

const Header = ({ title = 'Оны шилдэг 2026', children }) => (
  <header><div><h1>{title}</h1><p>{children}</p></div></header>
);

export default async function Page({ searchParams }) {
  const { t, admin } = await searchParams;
  const [subs, open] = await Promise.all([load(), isOpen()]);
  const s = summarize(subs, names, open);
  const people = <ul className="people">{names.map(n => <li key={n} className={s.done.includes(n) ? 'ok' : ''}>{n}{s.done.includes(n) && ' ✓'}</li>)}</ul>;

  if (admin) {
    if (admin !== ADMIN_TOKEN) return <Header>Энэ линк буруу байна.</Header>;
    return (
      <>
        <Header title="Удирдлага">{s.done.length}/{s.total} хүн бөглөсөн. Хариултууд одоо {open ? 'нээлттэй' : 'хаалттай'} байна. <a href="/">Үр дүнгийн хуудас →</a></Header>
        <main className="admin">
          {people}
          <form action={toggleOpen}>
            <input type="hidden" name="admin" value={admin} />
            <input type="hidden" name="open" value={open ? '0' : '1'} />
            <button>{open ? 'Хариултыг хаах (дахин засуулах)' : 'Бүгд бөглөсөн: хариултыг нээх'}</button>
          </form>
        </main>
      </>
    );
  }

  if (t) {
    const me = PEOPLE.findIndex(p => p.token === t);
    if (me < 0) return <Header>Энэ линк буруу байна. Илгээсэн хүнээсээ дахин асуугаарай.</Header>;
    if (s.results) return <Header>Хариултууд нээгдлээ! <a href="/">Үр дүнг харах →</a></Header>;
    return (
      <>
        <Header title={`Сайн уу, ${names[me]}!`}>
          Энэ жилийг дүгнээд найз бүрээ 2 үгээр тодорхойлж, яагаад гэдгээ бичээрэй. Хэн юу бичсэнийг хэн ч мэдэхгүй. Хариултууд нээгдэх хүртэл энэ линкээрээ орж хэдэн ч удаа засаж болно.
        </Header>
        <main><Form token={t} me={me} names={names} mine={subs[me]} progress={`${s.done.length}/${s.total} хүн бөглөсөн`} /></main>
      </>
    );
  }

  if (!s.results) return (
    <>
      <Header>{s.done.length}/{s.total} хүн бөглөсөн. Бүгд бөглөсний дараа энд хариултууд гарна.</Header>
      <main>{people}</main>
    </>
  );

  return (
    <>
      <Header>Энэ жил бид бие биенээ ингэж харсан. Аль аяга хэнийх вэ, таагаарай!</Header>
      <main className="cups">
        {shuffle(s.results).map((r, n) => (
          <article key={n}>
            <div className="mug">
              <h2>№ {n + 1}</h2>
              <ul className="words">{words(r.items).map(x => <li key={x.w}>{x.w}{x.n > 1 && <b>×{x.n}</b>}</li>)}</ul>
            </div>
            <details>
              <summary>Яагаад гэвэл…</summary>
              <ol>{r.items.map((x, k) => <li key={k}><b>{x.d.join(' · ')}</b>{x.why}</li>)}</ol>
            </details>
          </article>
        ))}
      </main>
    </>
  );
}
