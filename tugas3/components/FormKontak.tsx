// components/FormKontak.tsx
// Client Component: formulir terkendali dengan validasi sederhana.
'use client';

import { useState } from 'react';

export default function FormKontak() {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [pesan, setPesan] = useState('');
  const [terkirim, setTerkirim] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const tidakValid = nama.trim() === '' || !emailValid || pesan.trim().length < 10;

  const kirim = (e: React.FormEvent) => {
    e.preventDefault();
    if (tidakValid) return;
    setTerkirim(true);
    setNama('');
    setEmail('');
    setPesan('');
  };

  if (terkirim) {
    return (
      <div className="rounded-2xl border border-teal-400/30 bg-teal-500/10 p-8 text-center">
        <p className="text-4xl">✅</p>
        <p className="mt-3 text-lg font-bold text-white">Pesan berhasil dikirim!</p>
        <p className="mt-1 text-sm text-slate-300">Terima kasih, kami akan membalas maksimal 2 hari kerja.</p>
        <button
          type="button"
          onClick={() => setTerkirim(false)}
          className="mt-5 cursor-pointer rounded-lg border border-teal-400/60 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-500/20"
        >
          Kirim pesan lain
        </button>
      </div>
    );
  }

  const kelasInput =
    'w-full rounded-xl border border-white/10 bg-[#0c1113] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-teal-400/70 focus:ring-4 focus:ring-teal-500/10';

  return (
    <form onSubmit={kirim} className="space-y-4 rounded-2xl border border-white/10 bg-[#11171a] p-6">
      <h2 className="text-lg font-semibold text-white">Kirim Saran Film</h2>
      <label className="block space-y-1.5">
        <span className="text-sm text-slate-300">Nama</span>
        <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama kamu" className={kelasInput} />
      </label>
      <label className="block space-y-1.5">
        <span className="text-sm text-slate-300">Email</span>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" className={kelasInput} />
        {email !== '' && !emailValid && <span className="text-xs text-rose-400">Format email belum benar.</span>}
      </label>
      <label className="block space-y-1.5">
        <span className="text-sm text-slate-300">Pesan</span>
        <textarea
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          rows={4}
          placeholder="Contoh: Tolong tambahkan film Oppenheimer"
          className={kelasInput}
        />
        {pesan !== '' && pesan.trim().length < 10 && (
          <span className="text-xs text-rose-400">Pesan minimal 10 karakter.</span>
        )}
      </label>
      <button
        type="submit"
        disabled={tidakValid}
        className="w-full cursor-pointer rounded-lg bg-teal-500 py-3 text-sm font-semibold text-white transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Kirim Pesan
      </button>
    </form>
  );
}
