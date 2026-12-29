import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FIRST_PARTS, HOURS, PARTS, PLANS, RAILS } from '../src/data/site.js';
import { chatLink, openStatus, orderMessage, planFor, sampleAddress, togglePart } from '../src/lib/order.js';

test('setiap bagian tergantung tepat sekali di rak', () => {
  assert.deepEqual(RAILS.flat().sort(), PARTS.map((part) => part.id).sort());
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
