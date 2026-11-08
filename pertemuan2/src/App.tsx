
import { useState, useEffect } from 'react';
import './App.css';

import Kartu from './component/kartu';
import Penghitung from './component/Penghitung';
import FormTugas from './component/FormTugas';
import ItemTugas from './component/ItemTugas';

type Tugas = {
  id: number;
  judul: string;
  selesai: boolean;
};

function App() {
  // 1. State utama
  const [daftarTugas, setDaftarTugas] = useState<Tugas[]>(() => {
    const dataTersimpan = localStorage.getItem('daftar-tugas');

    if (dataTersimpan) {
      return JSON.parse(dataTersimpan) as Tugas[];
    }

    return [
      { id: 1, judul: 'Install Node.js dan Vite', selesai: true },
      { id: 2, judul: 'Pelajari useState', selesai: false },
    ];
  });

  const [filter, setFilter] = useState<'semua' | 'belum' | 'selesai'>('semua');

  // 2. Efek saat aplikasi pertama kali dibuka
  useEffect(() => {
    console.log('Aplikasi Daftar Tugas siap digunakan!');
  }, []);

  // 3. Memperbarui judul tab browser
  useEffect(() => {
    const sisa = daftarTugas.filter((tugas) => !tugas.selesai).length;
    document.title = `(${sisa}) Tugas Belum Selesai`;
  }, [daftarTugas]);

  // 4. Menyimpan tugas ke localStorage
  useEffect(() => {
    localStorage.setItem('daftar-tugas', JSON.stringify(daftarTugas));
  }, [daftarTugas]);

  // 5. Menambahkan tugas baru
  const tambahTugas = (judul: string) => {
    const tugasBaru: Tugas = {
      id: Date.now(),
      judul: judul,
      selesai: false,
    };

    setDaftarTugas([...daftarTugas, tugasBaru]);
  };

  // 6. Mengubah status tugas
  const ubahStatus = (id: number) => {
    const daftarBaru = daftarTugas.map((tugas) => {
      if (tugas.id === id) {
        return { ...tugas, selesai: !tugas.selesai };
      }

      return tugas;
    });

    setDaftarTugas(daftarBaru);
  };

  // 7. Menghapus satu tugas
  const hapusTugas = (id: number) => {
    setDaftarTugas(daftarTugas.filter((tugas) => tugas.id !== id));
  };

  // 8. Menghapus semua tugas yang selesai
  const hapusSemuaSelesai = () => {
    setDaftarTugas(daftarTugas.filter((tugas) => !tugas.selesai));
  };

  // 9. Menghitung jumlah tugas selesai
  const jumlahSelesai = daftarTugas.filter(
    (tugas) => tugas.selesai
  ).length;

  // 10. Menampilkan tugas berdasarkan filter
  const daftarTugasTerfilter = daftarTugas.filter((tugas) => {
    if (filter === 'belum') return !tugas.selesai;
    if (filter === 'selesai') return tugas.selesai;
    return true;
  });

  return (
    <div className="wadah">
      <h1 className="judul">Daftar Tugas Praktikum</h1>

      <p className="subjudul">
        Laboratorium Informatika - Modul 2: React Lanjutan
      </p>

      <Penghitung />

      <Kartu judul="Tambah Tugas Baru">
        <FormTugas onTambah={tambahTugas} />
      </Kartu>

      <Kartu judul="Daftar Tugas">
        <p className="ringkasan">
          {jumlahSelesai} dari {daftarTugas.length} tugas selesai
        </p>

        <div className="filter-tombol">
          <button
            className={`tombol-filter ${filter === 'semua' ? 'aktif' : ''}`}
            onClick={() => setFilter('semua')}
          >
            Semua
          </button>

          <button
            className={`tombol-filter ${filter === 'belum' ? 'aktif' : ''}`}
            onClick={() => setFilter('belum')}
          >
            Belum Selesai
          </button>

          <button
            className={`tombol-filter ${filter === 'selesai' ? 'aktif' : ''}`}
            onClick={() => setFilter('selesai')}
          >
            Selesai
          </button>
        </div>

        {daftarTugasTerfilter.length === 0 ? (
          <p className="kosong">
            {daftarTugas.length === 0
              ? 'Belum ada tugas. Yuk tambahkan tugas pertamamu!'
              : 'Tidak ada tugas pada filter ini.'}
          </p>
        ) : (
          <ul className="daftar">
            {daftarTugasTerfilter.map((tugas) => (
              <ItemTugas
                key={tugas.id}
                tugas={tugas}
                onUbahStatus={ubahStatus}
                onHapus={hapusTugas}
              />
            ))}
          </ul>
        )}

        {jumlahSelesai > 0 && (
          <button
            className="tombol tombol-merah"
            onClick={hapusSemuaSelesai}
          >
            Hapus Semua yang Selesai
          </button>
        )}
      </Kartu>
    </div>
  );
}

export default App;
