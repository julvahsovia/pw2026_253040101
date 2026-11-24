import type { Metadata } from 'next';
import Link from 'next/link';
import { daftarFilm, daftarGenre } from '@/data/film';

export const metadata: Metadata = {
  title: 'Tentang',
};

const fitur = [
  'Daftar film lengkap dengan poster, genre, sutradara, dan rating',
  'Pencarian, filter genre, dan pengurutan',
  'Halaman detail tiap film + rekomendasi film serupa',
  'Tombol favorit yang tersimpan setelah refresh',
  'Formulir kontak dengan validasi',
];

const teknologi = ['Next.js 16 (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS 4'];

export default function TentangPage() {
  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-white">Tentang FilmKu</h1>
        <p className="mt-3 leading-relaxed text-slate-400">
          FilmKu adalah katalog film sederhana yang dibuat sebagai tugas praktikum untuk mempelajari
          Next.js App Router, mulai dari layout, routing, sampai komponen server dan client. Saat ini
          FilmKu memuat {daftarFilm.length} film dari {daftarGenre.length} genre.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#11171a] p-6">
          <h2 className="font-semibold text-white">Fitur</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {fitur.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="text-teal-400">✓</span> {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#11171a] p-6">
          <h2 className="font-semibold text-white">Teknologi</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {teknologi.map((t) => (
              <span key={t} className="rounded-lg border border-teal-400/40 px-3 py-1.5 text-sm text-slate-200">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <Link
        href="/film"
        className="inline-block rounded-lg bg-teal-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-teal-600"
      >
        Jelajahi Katalog Film
      </Link>
    </div>
  );
}
