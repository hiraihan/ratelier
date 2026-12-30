import { PARTS, PLANS, WHATSAPP } from '../data/site.js';

/** Paket paling ringan yang memuat semua bagian terpilih; null bila belum ada isi. */
export function planFor(chosen) {
  const needed = PARTS.filter((part) => chosen.includes(part.id)).map((part) =>
    PLANS.findIndex((plan) => plan.id === part.plan),
  );
  return needed.length ? PLANS[Math.max(...needed)] : null;
}

/** Menambah atau melepas satu bagian, dengan urutan halaman tetap terjaga. */
export function togglePart(chosen, id) {
  const next = chosen.includes(id) ? chosen.filter((other) => other !== id) : [...chosen, id];
  return PARTS.map((part) => part.id).filter((other) => next.includes(other));
}

/** Nama bagian di tengah kalimat: "Tombol WhatsApp" menjadi "tombol WhatsApp", "SEO on-page" tetap. */
export function inSentence(label) {
  return /^[A-Z]{2}/.test(label) ? label : label[0].toLowerCase() + label.slice(1);
}

export function chatLink(message) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export const HELLO = 'Halo Ratelier, saya mau tanya soal pembuatan website.';

export function orderMessage({ name, note, chosen, link }) {
  const plan = planFor(chosen);
  const lines = [`Halo Ratelier, saya dari ${name.trim()}.`];
  if (plan) {
    lines.push('', 'Saya mau pesan website dengan isi:');
    for (const part of PARTS) if (chosen.includes(part.id)) lines.push(`- ${part.label}`);
    lines.push('', `Paket: ${plan.name} (${plan.price}, ${plan.time})`);
    if (link) lines.push(`Contohnya: ${link}`);
  }
  if (note.trim()) lines.push('', `Catatan: ${note.trim()}`);
  return lines.join('\n');
}

/** "Toko Melati" menjadi "tokomelati.com" untuk bilah alamat contoh. */
export function sampleAddress(name) {
  const slug = name
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 22);
  return `${slug || 'usahaanda'}.com`;
}

/** Status buka menurut jam WIB, di mana pun pengunjung berada. */
export function openStatus(hours, now = new Date()) {
  const wib = new Date(now.getTime() + 7 * 3600 * 1000);
  const time = wib.getUTCHours() + wib.getUTCMinutes() / 60;
  const today = hours[wib.getUTCDay()];
  return Boolean(today && time >= today[0] && time < today[1]);
}

const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

/** Kapan buka berikutnya, misalnya "besok pukul 09.00 WIB". */
export function nextOpening(hours, now = new Date()) {
  const wib = new Date(now.getTime() + 7 * 3600 * 1000);
  const hour = wib.getUTCHours();
  for (let ahead = 0; ahead <= 7; ahead += 1) {
    const day = (wib.getUTCDay() + ahead) % 7;
    if (!hours[day] || (ahead === 0 && hour >= hours[day][0])) continue;
    const when = ['hari ini', 'besok'][ahead] ?? DAY_NAMES[day];
    return `${when} pukul ${String(hours[day][0]).padStart(2, '0')}.00 WIB`;
  }
  return '';
}
