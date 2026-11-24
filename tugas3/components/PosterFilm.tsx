// components/PosterFilm.tsx
import Image from 'next/image';
import type { Film } from '@/data/film';

type Props = {
  film: Film;
  sizes?: string;
  prioritas?: boolean;
  className?: string;
};

export default function PosterFilm({ film, sizes = '300px', prioritas = false, className = '' }: Props) {
  return (
    <div className={`relative aspect-[2/3] overflow-hidden bg-slate-800 ${className}`}>
      <Image
        src={film.poster}
        alt={`Poster ${film.judul}`}
        fill
        sizes={sizes}
        priority={prioritas}
        className="object-cover transition duration-500 group-hover:scale-105"
      />
    </div>
  );
}
