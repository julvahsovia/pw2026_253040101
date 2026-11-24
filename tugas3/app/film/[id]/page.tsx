import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarFilm } from '@/data/film';
import { formatDurasi } from '@/lib/genre';
import Bintang from '@/components/Bintang';
import KartuFilm from '@/components/KartuFilm';
import PosterFilm from '@/components/PosterFilm';
import TombolFavorit from '@/components/TombolFavorit';

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return daftarFilm.map((film) => ({ id: film.id }));
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const film = daftarFilm.find((item) => item.id === id);
  return { title: film ? film.judul : 'Film Tidak Ditemukan' };
}

export default async function DetailFilmPage({ params }: Props) {
  const { id } = await params;
  const film = daftarFilm.find((item) => item.id === id);

  if (!film) {
    notFound();
  }

  const info = [
    { label: 'Sutradara', nilai: film.sutradara },
    { label: 'Tahun rilis', nilai: film.tahun },
    { label: 'Durasi', nilai: `${film.durasi} menit (${formatDurasi(film.durasi)})` },
    { label: 'Negara', nilai: film.negara },
  ];

  
  const lainnya = daftarFilm
    .filter((f) => f.id !== film.id)
    .sort((a, b) => Number(b.genre === film.genre) - Number(a.genre === film.genre) || b.rating - a.rating)
    .slice(0, 4);

  return (
    <div className="space-y-14">
      <Link href="/film" className="inline-block text-sm text-teal-300 hover:underline">
        &larr; Kembali ke Katalog Film
      </Link>

      <article className="relative overflow-hidden rounded-3xl border border-white/10">
        <Image src={film.poster} alt="" fill sizes="100vw" className="scale-110 object-cover opacity-40 blur-xl" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/60" />

        <div className="relative grid gap-10 p-6 sm:p-10 md:grid-cols-[260px_1fr]">
          <div className="mx-auto w-full max-w-[260px] self-start overflow-hidden rounded-2xl border-4 border-white/90 shadow-2xl">
            <PosterFilm film={film} sizes="260px" prioritas />
          </div>

          <div>
            <span className="rounded-md bg-teal-500 px-3 py-1 text-xs font-semibold text-white">{film.genre}</span>
            <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">{film.judul}</h1>
            <div className="mt-3 flex items-center gap-3">
              <Bintang rating={film.rating} />
              <span className="text-sm text-slate-300">
                {film.rating.toFixed(1)}/10 &middot; {film.tahun} &middot; {formatDurasi(film.durasi)}
              </span>
            </div>

            <p className="mt-6 max-w-2xl font-light leading-relaxed text-slate-200">{film.sinopsis}</p>

            <dl className="mt-6 grid max-w-xl grid-cols-2 gap-4">
              {info.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs text-slate-400">{item.label}</dt>
                  <dd className="font-medium text-white">{item.nilai}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 border-t border-white/10 pt-6">
              <TombolFavorit id={film.id} judul={film.judul} penyukaAwal={film.penyuka} />
            </div>
          </div>
        </div>
      </article>

      <section>
        <h2 className="mb-6 inline-block border-b border-teal-400/60 pb-2 text-2xl font-medium text-white">
          Mungkin Kamu Juga Suka
        </h2>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {lainnya.map((f) => (
            <KartuFilm key={f.id} film={f} />
          ))}
        </div>
      </section>
    </div>
  );
}
