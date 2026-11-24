// components/TombolFavorit.tsx
'use client';

import { useSyncExternalStore } from 'react';
import { apakahFavorit, langganan, ubahFavorit } from '@/lib/favorit';

type Props = {
  id: string;
  judul: string;
  penyukaAwal: number;
  ringkas?: boolean; // true = hanya tombol teks (dipakai di banner beranda)
};

export default function TombolFavorit({ id, judul, penyukaAwal, ringkas = false }: Props) {
  // Status favorit dibaca dari localStorage sehingga tetap tersimpan
  // walaupun halaman di-refresh. Di server nilainya selalu false.
  const favorit = useSyncExternalStore(langganan, () => apakahFavorit(id), () => false);
  const jumlah = favorit ? penyukaAwal + 1 : penyukaAwal;

  if (ringkas) {
    return (
      <button
        type="button"
        onClick={() => ubahFavorit(id)}
        className="cursor-pointer px-2 py-3 text-sm font-medium text-white transition hover:text-teal-300"
      >
        {favorit ? '❤️ Tersimpan di Favorit' : '⊕ Simpan ke Favorit'}
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={() => ubahFavorit(id)}
        className={`cursor-pointer rounded-lg px-5 py-3 text-sm font-semibold transition active:scale-95 ${
          favorit
            ? 'bg-teal-500 text-white hover:bg-teal-600'
            : 'border border-teal-400/70 text-white hover:bg-teal-500'
        }`}
      >
        {favorit ? '❤️ Masuk Favorit' : '🤍 Tambah ke Favorit'}
      </button>
      <span className="text-sm text-slate-400">
        <strong className="text-white">{jumlah}</strong> orang menyukai{' '}
        <strong className="text-white">{judul}</strong>
      </span>
    </div>
  );
}
