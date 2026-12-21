'use client';
import { useEffect, useState } from 'react';
import { saveVote } from './actions.js';

const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export default function Form({ token, me, names, mine, progress }) {
  const draftKey = 'draft-' + token;
  const others = names.map((n, i) => [n, i]).filter(([, i]) => i !== me);
  const [a, setA] = useState(() => mine ?? Object.fromEntries(others.map(([, i]) => [i, { d: ['', ''], why: '' }])));
  const [sent, setSent] = useState(!!mine);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ text: progress });

  // Unsent draft survives a closed tab; saved answers from the server win.
  useEffect(() => { if (!mine) { const d = read(draftKey); if (d) setA(d); } }, [mine, draftKey]);

  const set = (i, f) => setA(prev => { const next = { ...prev, [i]: f(prev[i]) }; write(draftKey, next); return next; });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg({ text: 'Илгээж байна…' });
    try {
      const r = await saveVote(token, a);
      if (r.error) setMsg({ text: r.error, err: true });
      else { setSent(true); setMsg({ text: 'Хадгалагдлаа! Баярлалаа 🎉 Дахин орж засаж болно.' }); }
    } catch {
      setMsg({ text: 'Илгээж чадсангүй. Интернэт холболтоо шалгаад дахин оролдоно уу.', err: true });
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid">
        {others.map(([n, i]) => (
          <section className="card" key={i}>
            <h2>{n}</h2>
            <div className="pair">
              {[0, 1].map(k => (
                <div key={k}>
                  <label htmlFor={`d-${i}-${k}`}>Тодорхойлолт {k + 1}</label>
                  <input id={`d-${i}-${k}`} maxLength={40} value={a[i]?.d?.[k] ?? ''}
                    onChange={e => set(i, x => ({ ...x, d: Object.assign([...(x?.d ?? ['', ''])], { [k]: e.target.value }) }))} />
                </div>
              ))}
            </div>
            <label htmlFor={`w-${i}`}>Яагаад?</label>
            <textarea id={`w-${i}`} maxLength={300} value={a[i]?.why ?? ''} onChange={e => set(i, x => ({ ...x, why: e.target.value }))} />
          </section>
        ))}
      </div>
      <div className="bar"><div>
        <button disabled={busy}>{sent ? 'Шинэчлэх' : 'Илгээх'}</button>
        <span className={msg.err ? 'msg err' : 'msg'} aria-live="polite">{msg.text}</span>
      </div></div>
    </form>
  );
}
