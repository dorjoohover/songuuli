'use server';
import { revalidatePath } from 'next/cache';
import { ADMIN_TOKEN, PEOPLE } from '../lib/people.js';
import { clean } from '../lib/logic.js';
import { isOpen, save, setOpen } from '../lib/store.js';

export async function saveVote(token, answers) {
  const me = PEOPLE.findIndex(p => p.token === token);
  if (!token || me < 0) return { error: 'Линк буруу байна' };
  // Locked while results are visible: a live edit would show who changed which answer.
  if (await isOpen()) return { error: 'Хариултууд нээлттэй байгаа тул одоо засах боломжгүй' };
  let data;
  try { data = clean(answers, me, PEOPLE.length); } catch (e) { return { error: e.message }; }
  await save(me, data);
  return { ok: true };
}

export async function toggleOpen(form) {
  if (form.get('admin') !== ADMIN_TOKEN) return;
  await setOpen(form.get('open') === '1');
  revalidatePath('/');
}
