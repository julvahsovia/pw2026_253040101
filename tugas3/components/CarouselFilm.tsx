// components/CarouselFilm.tsx
// Client Component: daftar film yang bisa digeser dengan tombol panah.
'use client';

import Link from 'next/link';
import { useRef } from 'react';
import type { Film } from '@/data/film';
import PosterFilm from './PosterFilm';

export default function CarouselFilm({ film }: { film: Film[] }) {
  const wadah = useRef<HTMLDivElement>(null);

  const geser = (arah: number) => {
    const el = wadah.current;
    if (el) el.scrollBy({ left: arah * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  const tombol =
    'absolute top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-lg text-teal-700 shadow-lg transition hover:bg-teal-50';

  return (
    <div className="relative">
      <button type="button" aria-label="Geser kiri" onClick={() => geser(-1)} className={`${tombol} -left-4`}>
        ←
      </button>
      <div ref={wadah} className="tanpa-scrollbar flex snap-x gap-5 overflow-x-auto scroll-smooth px-1 py-2">
        {film.map((f) => (
          <Link
            key={f.id}
            href={`/film/${f.id}`}
            className="group w-40 shrink-0 snap-start sm:w-48"
          >
            <div className="overflow-hidden rounded-2xl border-[3px] border-white/90 transition group-hover:border-teal-400">
              <PosterFilm film={f} sizes="200px" />
            </div>
            <p className="mt-3 truncate text-sm font-semibold text-white">{f.judul}</p>
            <p className="text-xs text-slate-400">
              {f.genre} &middot; {f.tahun}
            </p>
          </Link>
        ))}
      </div>
      <button type="button" aria-label="Geser kanan" onClick={() => geser(1)} className={`${tombol} -right-4`}>
        →
      </button>
    </div>
  );
}
