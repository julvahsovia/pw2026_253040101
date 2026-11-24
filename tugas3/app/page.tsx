// app/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { daftarFilm } from '@/data/film';
import { formatDurasi } from '@/lib/genre';
import Bintang from '@/components/Bintang';
import CarouselFilm from '@/components/CarouselFilm';
import KartuFilm from '@/components/KartuFilm';
import PosterFilm from '@/components/PosterFilm';
import TombolFavorit from '@/components/TombolFavorit';

export default function HomePage() {
  // Film unggulan di banner: Interstellar
  const unggulan = daftarFilm.find((f) => f.id === 'interstellar') ?? daftarFilm[0];
  const terbaru = [...daftarFilm].sort((a, b) => b.tahun - a.tahun);
  const populer = [...daftarFilm].sort((a, b) => b.penyuka - a.penyuka).slice(0, 4);

  return (
    <div className="space-y-14">
      {/* ===== Banner utama ===== */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10">
        {/* Latar: poster diperbesar & diburamkan */}
        <Image
          src={unggulan.poster}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover object-center opacity-60 blur-md"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/30" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080b0c] to-transparent" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-500/25 blur-3xl" />

        <div className="relative grid items-center gap-10 p-8 sm:p-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-medium text-slate-200">
              {unggulan.genre} / {unggulan.tahun}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-6xl">{unggulan.judul}</h1>
            <p className="mt-5 max-w-xl font-light leading-relaxed text-slate-300">{unggulan.sinopsis}</p>
            <div className="mt-5 flex items-center gap-4">
              <Bintang rating={unggulan.rating} besar />
              <span className="text-sm text-slate-400">
                {unggulan.rating.toFixed(1)} &middot; {formatDurasi(unggulan.durasi)}
              </span>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/film/${unggulan.id}`}
                className="rounded-lg bg-teal-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-teal-500/20 transition hover:bg-teal-600"
              >
                ▷ Lihat Detail
              </Link>
              <TombolFavorit id={unggulan.id} judul={unggulan.judul} penyukaAwal={unggulan.penyuka} ringkas />
            </div>
          </div>

          <Link href={`/film/${unggulan.id}`} className="group mx-auto hidden w-full max-w-[280px] md:block">
            <div className="rotate-3 overflow-hidden rounded-2xl border-4 border-white/90 shadow-2xl transition duration-500 group-hover:rotate-0">
              <PosterFilm film={unggulan} sizes="280px" prioritas />
            </div>
          </Link>
        </div>
      </section>

      {/* ===== Film terbaru (carousel) ===== */}
      <section>
        <h2 className="mb-6 inline-block border-b border-teal-400/60 pb-2 text-2xl font-medium text-white">
          Film Terbaru
        </h2>
        <CarouselFilm film={terbaru} />
      </section>

      {/* ===== Paling populer ===== */}
      <section>
        <div className="mb-6 flex items-end justify-between">
          <h2 className="inline-block border-b border-teal-400/60 pb-2 text-2xl font-medium text-white">
            Paling Populer
          </h2>
          <Link href="/film" className="text-sm text-teal-300 hover:underline">
            Lihat semua &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {populer.map((film) => (
            <KartuFilm key={film.id} film={film} />
          ))}
        </div>
      </section>
    </div>
  );
}
