import { get, put } from '@vercel/blob';
import { PEOPLE } from './people.js';

// shortcut: without a Blob token in dev, answers live in memory and vanish on restart; production always uses Blob.
const mem = process.env.BLOB_READ_WRITE_TOKEN || process.env.NODE_ENV === 'production' ? null : (globalThis.__votes ??= new Map());
const path = i => `votes/${i}.json`;

export const load = () => Promise.all(PEOPLE.map(async (_, i) => {
  if (mem) return mem.get(i) ?? null;
  const r = await get(path(i), { access: 'private', useCache: false });
  return r?.statusCode === 200 ? new Response(r.stream).json() : null;
}));

export const save = (i, data) => mem
  ? mem.set(i, data)
  : put(path(i), JSON.stringify(data), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json' });
