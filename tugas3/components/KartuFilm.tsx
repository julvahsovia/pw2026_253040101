// components/KartuFilm.tsx
import Link from 'next/link';
import type { Film } from '@/data/film';
import PosterFilm from './PosterFilm';

export default function KartuFilm({ film }: { film: Film }) {
  return (
    <Link
      href={`/film/${film.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#11171a] transition duration-300 hover:-translate-y-1 hover:border-teal-400/60 hover:shadow-2xl hover:shadow-teal-500/10"
    >
      <div className="relative">
        <PosterFilm film={film} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" />
        <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-teal-300 backdrop-blur">
          ★ {film.rating.toFixed(1)}
        </span>
        <span className="absolute bottom-3 left-3 rounded-md bg-teal-500/90 px-2.5 py-1 text-xs font-semibold text-white transition group-hover:opacity-0">
          {film.genre}
        </span>
        <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-center bg-gradient-to-t from-black/90 to-transparent pb-4 pt-12 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
          <span className="rounded-lg bg-teal-500 px-4 py-2 text-xs font-semibold text-white">▶ Lihat Detail</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h2 className="font-semibold leading-snug text-white">{film.judul}</h2>
        <p className="mt-1 text-xs text-slate-400">
          {film.sutradara} &middot; {film.tahun}
        </p>
        <p className="mt-auto pt-3 text-xs text-slate-500">⏱ {film.durasi} menit &middot; {film.negara}</p>
      </div>
    </Link>
  );
}
