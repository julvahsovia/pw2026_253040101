import type { Metadata } from 'next';
import FormKontak from '@/components/FormKontak';

export const metadata: Metadata = {
  title: 'Kontak',
};

const kontak = [
  { label: 'Email', nilai: 'filmku@contoh.com' },
  { label: 'Instagram', nilai: '@filmku.contoh' },
  { label: 'Waktu balasan', nilai: 'Maksimal 2 hari kerja' },
];

export default function KontakPage() {
  return (
    <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
      <div>
        <h1 className="text-3xl font-bold text-white">Kontak</h1>
        <p className="mt-3 text-slate-400">Punya saran film yang perlu ditambahkan? Hubungi pengelola FilmKu.</p>
        <ul className="mt-8 space-y-3">
          {kontak.map((k) => (
            <li key={k.label} className="rounded-xl border border-white/10 bg-[#11171a] p-4">
              <p className="text-xs text-slate-500">{k.label}</p>
              <p className="font-medium text-white">{k.nilai}</p>
            </li>
          ))}
        </ul>
      </div>
      <FormKontak />
    </div>
  );
}
