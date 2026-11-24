// components/Navbar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useSyncExternalStore } from 'react';
import { jumlahFavorit, langganan } from '@/lib/favorit';

const daftarLink = [
  { href: '/', label: 'Beranda' },
  { href: '/film', label: 'Katalog Film' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const totalFavorit = useSyncExternalStore(langganan, jumlahFavorit, () => 0);

  const cekAktif = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-[#080b0c]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" onClick={() => setMenuTerbuka(false)} className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-500 text-sm text-white">▶</span>
          <span className="leading-none">
            <span className="block text-xl font-extrabold tracking-tight text-white">FILMKU</span>
            <span className="block text-[9px] font-semibold tracking-[0.3em] text-teal-400">KATALOG FILM</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {daftarLink.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm transition ${
                  cekAktif(item.href)
                    ? 'font-bold text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <Link href="/film" aria-label="Cari film" className="text-xl text-slate-300 hover:text-white">
            ⌕
          </Link>
          <span className="rounded-lg border border-teal-400/60 px-4 py-2 text-sm text-white">
            ❤️ {totalFavorit} Favorit
          </span>
        </div>

        <button
          type="button"
          aria-label="Buka menu"
          onClick={() => setMenuTerbuka(!menuTerbuka)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white md:hidden"
        >
          {menuTerbuka ? '✕' : '☰'}
        </button>
      </nav>

      {menuTerbuka && (
        <ul className="space-y-1 border-t border-white/10 px-6 py-3 md:hidden">
          {daftarLink.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setMenuTerbuka(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm ${
                  cekAktif(item.href) ? 'bg-teal-500 font-semibold text-white' : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="px-3 pt-1 text-sm text-slate-400">❤️ {totalFavorit} film favorit</li>
        </ul>
      )}
    </header>
  );
}
