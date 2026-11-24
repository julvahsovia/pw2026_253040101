// components/Bintang.tsx
import { jumlahBintang } from '@/lib/genre';

export default function Bintang({ rating, besar = false }: { rating: number; besar?: boolean }) {
  const penuh = jumlahBintang(rating);
  return (
    <div className={`flex items-center gap-1 ${besar ? 'text-2xl' : 'text-sm'}`} aria-label={`Rating ${rating}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= penuh ? 'text-teal-400' : 'text-slate-600'}>
          ★
        </span>
      ))}
    </div>
  );
}
