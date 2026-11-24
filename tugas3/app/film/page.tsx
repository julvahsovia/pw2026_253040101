import type { Metadata } from 'next';
import { daftarFilm } from '@/data/film';
import KatalogInteraktif from '@/components/KatalogInteraktif';

export const metadata: Metadata = {
  title: 'Katalog Film',
};


export default function KatalogFilmPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white">Katalog Film</h1>
      <p className="mt-1 text-slate-400">Pilih film untuk melihat sinopsis dan informasi lengkapnya.</p>
      <div className="mt-6">
        <KatalogInteraktif film={daftarFilm} />
      </div>
    </div>
  );
}
