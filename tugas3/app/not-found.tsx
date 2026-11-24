// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="text-8xl font-extrabold text-teal-400">404</p>
      <h1 className="mt-4 text-2xl font-bold text-white">Halaman atau Film Tidak Ditemukan</h1>
      <p className="mt-3 text-slate-400">
        Maaf, alamat yang kamu buka tidak tersedia atau film yang dicari tidak ada di katalog.
      </p>
      <Link
        href="/film"
        className="mt-8 inline-block rounded-lg bg-teal-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-teal-600"
      >
        Kembali ke Katalog Film
      </Link>
    </div>
  );
}
