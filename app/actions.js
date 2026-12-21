'use server';
import { PEOPLE } from '../lib/people.js';
import { clean } from '../lib/logic.js';
import { load, save } from '../lib/store.js';

export async function saveVote(token, answers) {
  const me = PEOPLE.findIndex(p => p.token === token);
  if (!token || me < 0) return { error: 'Линк буруу байна' };
  const subs = await load();
  if (subs.every(Boolean)) return { error: 'Бүгд бөглөж дууссан тул одоо засах боломжгүй' };
  let data;
  try { data = clean(answers, me, PEOPLE.length); } catch (e) { return { error: e.message }; }
  await save(me, data);
  return { ok: true };
}
