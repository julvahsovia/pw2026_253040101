// components/KatalogInteraktif.tsx
// Client Component: mencari, menyaring genre, dan mengurutkan film.
'use client';

import { useState } from 'react';
import { daftarGenre, type Film, type Genre } from '@/data/film';
import KartuFilm from './KartuFilm';

type Urutan = 'populer' | 'rating' | 'terbaru' | 'judul';

export default function KatalogInteraktif({ film }: { film: Film[] }) {
  const [kataKunci, setKataKunci] = useState('');
  const [genre, setGenre] = useState<Genre | 'Semua'>('Semua');
  const [urutan, setUrutan] = useState<Urutan>('populer');

  // Nilai turunan: dihitung dari state, tidak disimpan sebagai state baru
  const hasil = film
    .filter((f) => genre === 'Semua' || f.genre === genre)
    .filter((f) => {
      const kunci = kataKunci.toLowerCase();
      return f.judul.toLowerCase().includes(kunci) || f.sutradara.toLowerCase().includes(kunci);
    })
    .sort((a, b) => {
      if (urutan === 'rating') return b.rating - a.rating;
      if (urutan === 'terbaru') return b.tahun - a.tahun;
      if (urutan === 'judul') return a.judul.localeCompare(b.judul);
      return b.penyuka - a.penyuka;
    });

  const pilihanGenre: (Genre | 'Semua')[] = ['Semua', ...daftarGenre];
  const kelasInput =
    'rounded-xl border border-white/10 bg-[#11171a] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-teal-400/70 focus:ring-4 focus:ring-teal-500/10';

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={kataKunci}
          onChange={(e) => setKataKunci(e.target.value)}
          placeholder="⌕  Cari judul atau sutradara..."
          className={`flex-1 ${kelasInput}`}
        />
        <select value={urutan} onChange={(e) => setUrutan(e.target.value as Urutan)} className={kelasInput}>
          <option value="populer">Paling populer</option>
          <option value="rating">Rating tertinggi</option>
          <option value="terbaru">Rilis terbaru</option>
          <option value="judul">Judul A–Z</option>
        </select>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {pilihanGenre.map((g) => {
          const jumlah = g === 'Semua' ? film.length : film.filter((f) => f.genre === g).length;
          return (
            <button
              key={g}
              type="button"
              onClick={() => setGenre(g)}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition ${
                genre === g
                  ? 'bg-teal-500 text-white'
                  : 'border border-white/10 text-slate-300 hover:border-teal-400/50 hover:text-white'
              }`}
            >
              {g} <span className={genre === g ? 'text-teal-100' : 'text-slate-500'}>({jumlah})</span>
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-sm text-slate-400">
        Menampilkan <strong className="text-white">{hasil.length}</strong> dari {film.length} film
      </p>

      {hasil.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-white/15 p-12 text-center">
          <p className="text-4xl">🎞️</p>
          <p className="mt-3 font-semibold text-white">Film tidak ditemukan</p>
          <p className="mt-1 text-sm text-slate-400">Coba kata kunci lain atau pilih genre &quot;Semua&quot;.</p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {hasil.map((f) => (
            <KartuFilm key={f.id} film={f} />
          ))}
        </div>
      )}
    </div>
  );
}
