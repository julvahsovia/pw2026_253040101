// app/layout.tsx
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: {
    default: 'FilmKu — Katalog Film',
    template: '%s | FilmKu',
  },
  description: 'Katalog film menggunakan Next.js App Router.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${poppins.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
          {children}
        </main>
        <footer className="border-t border-white/5 py-6 text-center text-sm text-slate-500">
          FilmKu &copy; 2026 — Tugas Praktikum Pemrograman Web
        </footer>
      </body>
    </html>
  );
}
