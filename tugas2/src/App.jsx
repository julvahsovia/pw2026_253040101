import { useState, useEffect } from 'react';
import './App.css';
import Kartu from './Kartu';
import RingkasanSaldo from './RingkasanSaldo';
import FormTransaksi from './FormTransaksi';
import ItemTransaksi from './ItemTransaksi';

const OPSI_FILTER = [
  { nilai: 'semua', label: 'Semua' },
  { nilai: 'pemasukan', label: 'Masuk' },
  { nilai: 'pengeluaran', label: 'Keluar' },
];

function App() {
  
  const [daftarTransaksi, setDaftarTransaksi] = useState(() => {
    const dataTersimpan = localStorage.getItem('catatan-keuangan');
    if (dataTersimpan) {
      return JSON.parse(dataTersimpan);
    }
    return [];
  });

  const [filter, setFilter] = useState('semua');

  useEffect(() => {
    localStorage.setItem('catatan-keuangan', JSON.stringify(daftarTransaksi));
  }, [daftarTransaksi]);

   useEffect(() => {
    const saldoSekarang = daftarTransaksi.reduce(
      (jumlah, t) => (t.jenis === 'pemasukan' ? jumlah + t.nominal : jumlah - t.nominal),
      0
    );
    document.title = `Rp ${saldoSekarang.toLocaleString('id-ID')} | Catatan Keuangan`;
  }, [daftarTransaksi]);

  const tambahTransaksi = ({ keterangan, nominal, jenis }) => {
    const transaksiBaru = {
      id: Date.now(),
      keterangan,
      nominal,
      jenis,
      tanggal: new Date().toISOString(),
    };
    setDaftarTransaksi([transaksiBaru, ...daftarTransaksi]);
  };

   const hapusTransaksi = (id) => {
    setDaftarTransaksi(daftarTransaksi.filter((t) => t.id !== id));
  };

  const totalPemasukan = daftarTransaksi
    .filter((t) => t.jenis === 'pemasukan')
    .reduce((jumlah, t) => jumlah + t.nominal, 0);

  const totalPengeluaran = daftarTransaksi
    .filter((t) => t.jenis === 'pengeluaran')
    .reduce((jumlah, t) => jumlah + t.nominal, 0);

  const saldo = totalPemasukan - totalPengeluaran;

  const daftarTampil =
    filter === 'semua'
      ? daftarTransaksi
      : daftarTransaksi.filter((t) => t.jenis === filter);

  
  const tabFilter = (
    <div className="tab" role="group" aria-label="Filter transaksi">
      {OPSI_FILTER.map((opsi) => (
        <button
          key={opsi.nilai}
          className={filter === opsi.nilai ? 'tab-btn aktif' : 'tab-btn'}
          aria-pressed={filter === opsi.nilai}
          onClick={() => setFilter(opsi.nilai)}
        >
          {opsi.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="halaman">
      <div className="wadah">
        <header className="kepala">
          <h1>Catatan Keuangan Mini</h1>
          <p>Catat uang masuk dan keluar, saldo dihitung otomatis.</p>
        </header>

        <div className="tata">
          <aside className="kolom-kiri">
            <RingkasanSaldo
              pemasukan={totalPemasukan}
              pengeluaran={totalPengeluaran}
              saldo={saldo}
              jumlahTransaksi={daftarTransaksi.length}
            />

            <Kartu judul="Transaksi baru">
              <FormTransaksi onTambah={tambahTransaksi} />
            </Kartu>
          </aside>

          <main className="kolom-kanan">
            <Kartu judul="Riwayat transaksi" aksi={tabFilter}>
              {daftarTransaksi.length === 0 ? (
                <p className="kosong">
                  Belum ada transaksi. Isi formulir di samping untuk mencatat
                  pemasukan atau pengeluaran pertamamu.
                </p>
              ) : daftarTampil.length === 0 ? (
                <p className="kosong">Tidak ada transaksi pada filter ini.</p>
              ) : (
                <ul className="daftar">
                  {daftarTampil.map((transaksi) => (
                    <ItemTransaksi
                      key={transaksi.id}
                      transaksi={transaksi}
                      onHapus={hapusTransaksi}
                    />
                  ))}
                </ul>
              )}
            </Kartu>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
