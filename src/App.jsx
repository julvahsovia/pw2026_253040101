// src/App.jsx - kerangka aplikasi: header + navigasi tab + dua halaman
import { useState } from 'react';
import './App.css';
import DaftarTugas from './DaftarTugas';
import CatatanKeuangan from './CatatanKeuangan';

const HALAMAN = [
  { id: 'tugas', label: 'Daftar Tugas', Komponen: DaftarTugas },
  { id: 'keuangan', label: 'Catatan Keuangan', Komponen: CatatanKeuangan },
];

function App() {
  // State halaman aktif. Data masing-masing halaman tetap aman karena
  // disimpan di localStorage, jadi tidak hilang saat berpindah tab.
  const [halamanAktif, setHalamanAktif] = useState('tugas');

  const halaman = HALAMAN.find((h) => h.id === halamanAktif);
  const Halaman = halaman.Komponen;

  return (
    <div className="wadah">
      <header className="kepala">
        <h1 className="judul">Praktikum Web</h1>
        <p className="subjudul">Laboratorium informatika - modul 2:React lanjutan</p>
      </header>

      <nav className="tab-bar" role="tablist" aria-label="Pilih halaman">
        {HALAMAN.map((h) => (
          <button
            key={h.id}
            role="tab"
            aria-selected={halamanAktif === h.id}
            className={halamanAktif === h.id ? 'tab aktif' : 'tab'}
            onClick={() => setHalamanAktif(h.id)}
          >
            {h.label}
          </button>
        ))}
      </nav>

      <main>
        <Halaman />
      </main>

      <footer className="kaki">Laboratorium Informatika - Praktikum Web</footer>
    </div>
  );
}

export default App;
