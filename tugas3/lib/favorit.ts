// lib/favorit.ts
// Menyimpan daftar id film favorit di localStorage, lalu memberi tahu
// semua komponen yang sedang memakainya setiap kali datanya berubah.
const KUNCI = 'filmku-favorit';
const EVENT = 'filmku-favorit-berubah';

function baca(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KUNCI) ?? '[]');
  } catch {
    return [];
  }
}

export function apakahFavorit(id: string) {
  return baca().includes(id);
}

export function jumlahFavorit() {
  return baca().length;
}

export function ubahFavorit(id: string) {
  const daftar = baca();
  const baru = daftar.includes(id)
    ? daftar.filter((item) => item !== id)
    : [...daftar, id];
  localStorage.setItem(KUNCI, JSON.stringify(baru));
  window.dispatchEvent(new Event(EVENT));
}

export function langganan(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener('storage', callback); // perubahan dari tab lain
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}
