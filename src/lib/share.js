import { PARTS } from '../data/site.js';
import { PAINTS, TRADES } from '../data/trades.js';

const PREFIX = '#contoh?';
export const NAME_LIMIT = 28;

/** Halaman contoh sebagai bagian akhir alamat. Memakai `#`, jadi nama usaha tidak terkirim ke server. */
export function packSample({ name, trade, paint, chosen }) {
  const query = new URLSearchParams({ usaha: trade, cat: paint, isi: chosen.join('.') });
  if (name.trim()) query.set('nama', name.trim());
  return PREFIX + query;
}

/** Kebalikannya. Tautan bisa ditulis siapa saja, jadi hanya nilai yang dikenal yang dipakai. */
export function readSample(hash) {
  if (!hash.startsWith(PREFIX)) return null;
  const query = new URLSearchParams(hash.slice(PREFIX.length));
  const known = (list, id) => (list.some((item) => item.id === id) ? id : list[0].id);
  const asked = (query.get('isi') ?? '').split('.');
  return {
    name: (query.get('nama') ?? '').slice(0, NAME_LIMIT),
    trade: known(TRADES, query.get('usaha')),
    paint: known(PAINTS, query.get('cat')),
    chosen: PARTS.map((part) => part.id).filter((id) => asked.includes(id)),
  };
}
