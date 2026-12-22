'use server';
import { PEOPLE, isOpen } from '../lib/people.js';
import { clean } from '../lib/logic.js';
import { save } from '../lib/store.js';

export async function saveVote(token, answers) {
  const me = PEOPLE.findIndex(p => p.token === token);
  if (!token || me < 0) return { error: 'Линк буруу байна' };
  if (isOpen()) return { error: 'Хариултууд нээгдсэн тул одоо засах боломжгүй' };
  let data;
  try { data = clean(answers, me, PEOPLE.length); } catch (e) { return { error: e.message }; }
  await save(me, data);
  return { ok: true };
}
