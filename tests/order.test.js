import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FIRST_PARTS, HOURS, PARTS, PLANS, PROJECTS } from '../src/data/site.js';
import { PAINTS, TRADES } from '../src/data/trades.js';
import { packSample, readSample } from '../src/lib/share.js';
import { chatLink, inSentence, nextOpening, openStatus, orderMessage, planFor, sampleAddress, togglePart } from '../src/lib/order.js';

test('setiap bagian punya rak, dan tidak ada rak yang kosong', () => {
  assert.deepEqual(new Set(PARTS.map((part) => part.plan)), new Set(PLANS.map((plan) => plan.id)));
});

test('paket mengikuti bagian yang paling berat', () => {
  assert.equal(planFor([]), null);
  assert.equal(planFor(FIRST_PARTS).id, 'starter');
  assert.equal(planFor(['depan', 'seo']).id, 'professional');
  assert.equal(planFor(['bayar', 'depan', 'seo']).id, 'enterprise');
});

test('memilih paket dari daftar harga menghasilkan paket yang sama di nota', () => {
  for (const plan of PLANS) assert.equal(planFor(plan.parts).id, plan.id);
});

test('bagian selalu tersusun menurut urutan halaman', () => {
  assert.deepEqual(togglePart(['depan', 'wa'], 'daftar'), ['depan', 'daftar', 'wa']);
  assert.deepEqual(togglePart(['depan', 'daftar', 'wa'], 'daftar'), ['depan', 'wa']);
});

test('pesan WhatsApp memuat isi nota dan aman untuk tautan', () => {
  const message = orderMessage({ name: ' Kopi & Teh #1 ', note: 'tayang bulan depan', chosen: ['depan', 'wa'] });
  assert.match(message, /saya dari Kopi & Teh #1\./);
  assert.match(message, /- Tampilan depan\n- Tombol WhatsApp/);
  assert.match(message, /Starter \(Rp800\.000, 1–3 hari\)/);
  assert.match(message, /Catatan: tayang bulan depan/);
  assert.equal(new URL(chatLink(message)).searchParams.get('text'), message);
});

test('alamat contoh selalu sah', () => {
  assert.equal(sampleAddress('Toko Melati'), 'tokomelati.com');
  assert.equal(sampleAddress('Café Señja!'), 'cafesenja.com');
  assert.equal(sampleAddress('🍜'), 'usahaanda.com');
});

test('status buka memakai jam WIB', () => {
  const at = (iso) => openStatus(HOURS, new Date(iso));
  assert.equal(at('2026-12-29T09:00:00+07:00'), true); // Selasa
  assert.equal(at('2026-12-29T18:00:00+07:00'), false);
  assert.equal(at('2026-12-28T23:30:00-05:00'), true); // Selasa 11.30 WIB
  assert.equal(at('2027-01-02T14:30:00+07:00'), false); // Sabtu
  assert.equal(at('2027-01-03T10:00:00+07:00'), false); // Minggu
});

test('tautan contoh kembali menjadi pesanan yang sama', () => {
  const order = { name: 'Kopi & Teh #1', trade: 'salon', paint: 'jambon', chosen: ['depan', 'bayar', 'wa'] };
  assert.deepEqual(readSample(packSample(order)), order);
  const message = orderMessage({ ...order, note: '', link: `https://ratelier.tech/${packSample(order)}` });
  const link = message.match(/https:\S+/)[0];
  assert.deepEqual(readSample(new URL(link).hash), order);
});

test('tautan contoh yang aneh tidak merusak apa pun', () => {
  assert.equal(readSample('#nota'), null);
  assert.deepEqual(readSample('#contoh?usaha=__proto__&cat=x&isi=wa.depan.wa.<b>'), {
    name: '',
    trade: TRADES[0].id,
    paint: PAINTS[0].id,
    chosen: ['depan', 'wa'],
  });
  assert.equal(readSample(`#contoh?nama=${'a'.repeat(500)}`).name.length, 28);
});

test('karya hanya menyebut bagian yang ada di rak', () => {
  const known = new Set(PARTS.map((part) => part.id));
  for (const project of PROJECTS) assert.ok(project.parts.length && project.parts.every((id) => known.has(id)));
});

test('tiap jenis usaha punya tiga barang dan jam buka yang masuk akal', () => {
  for (const trade of TRADES) {
    assert.equal(trade.items.length, 3);
    assert.equal(trade.goods.length, 3);
    assert.ok(trade.hours[0] < trade.hours[1]);
  }
});

test('nama bagian tetap benar di tengah kalimat', () => {
  assert.equal(inSentence('Tombol WhatsApp'), 'tombol WhatsApp');
  assert.equal(inSentence('SEO on-page'), 'SEO on-page');
});

test('jam buka berikutnya melewati hari Minggu', () => {
  const at = (iso) => nextOpening(HOURS, new Date(iso));
  assert.equal(at('2026-12-29T06:00:00+07:00'), 'hari ini pukul 09.00 WIB'); // Selasa pagi
  assert.equal(at('2026-12-29T19:00:00+07:00'), 'besok pukul 09.00 WIB');
  assert.equal(at('2027-01-02T15:00:00+07:00'), 'Senin pukul 09.00 WIB'); // Sabtu sore
  assert.equal(at('2027-01-03T10:00:00+07:00'), 'besok pukul 09.00 WIB'); // Minggu
});
