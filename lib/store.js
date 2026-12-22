import { get, put } from '@vercel/blob';
import { PEOPLE } from './people.js';

// shortcut: without a Blob token in dev, data lives in memory and vanishes on restart; production always uses Blob.
const mem = process.env.BLOB_READ_WRITE_TOKEN || process.env.NODE_ENV === 'production' ? null : (globalThis.__votes ??= new Map());

async function read(path) {
  if (mem) return mem.get(path) ?? null;
  const r = await get(path, { access: 'private', useCache: false });
  return r?.statusCode === 200 ? new Response(r.stream).json() : null;
}

const write = (path, data) => mem
  ? mem.set(path, data)
  : put(path, JSON.stringify(data), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json' });

export const load = () => Promise.all(PEOPLE.map((_, i) => read(`votes/${i}.json`)));
export const save = (i, data) => write(`votes/${i}.json`, data);
export const isOpen = async () => !!(await read('state.json'))?.open;
export const setOpen = open => write('state.json', { open });
