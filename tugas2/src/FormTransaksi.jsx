
import { useState } from 'react';

const BATAS_KARAKTER = 50;

function FormTransaksi({ onTambah }) {
  // State lokal untuk semua input (controlled form)
  const [keterangan, setKeterangan] = useState('');
  const [nominal, setNominal] = useState('');
  const [jenis, setJenis] = useState('pemasukan');

  
  const nominalAngka = Number(nominal); // input selalu teks -> ubah ke angka
  const terlaluPanjang = keterangan.length > BATAS_KARAKTER;
  const nominalSalah = nominal !== '' && (isNaN(nominalAngka) || nominalAngka <= 0);
  const tidakValid =
    keterangan.trim() === '' || terlaluPanjang || nominal === '' || nominalSalah;

  const tanganiKirim = (event) => {
    event.preventDefault(); // cegah halaman reload
    if (tidakValid) return;

    onTambah({ keterangan: keterangan.trim(), nominal: nominalAngka, jenis }); // lapor ke induk

    setKeterangan('');
    setNominal('');
  };

  const adalahPemasukan = jenis === 'pemasukan';

  return (
    <form className="form" onSubmit={tanganiKirim} noValidate>
      {/* Pilihan jenis: dua tombol, state "jenis" menentukan yang aktif */}
      <div className="pilih-jenis" role="group" aria-label="Jenis transaksi">
        <button
          type="button"
          className={adalahPemasukan ? 'jenis jenis-masuk aktif' : 'jenis'}
          aria-pressed={adalahPemasukan}
          onClick={() => setJenis('pemasukan')}
        >
          Pemasukan
        </button>
        <button
          type="button"
          className={!adalahPemasukan ? 'jenis jenis-keluar aktif' : 'jenis'}
          aria-pressed={!adalahPemasukan}
          onClick={() => setJenis('pengeluaran')}
        >
          Pengeluaran
        </button>
      </div>

      <label className="bidang">
        <span className="bidang-label">
          Keterangan
          <em className={terlaluPanjang ? 'hitung lebih' : 'hitung'}>
            {keterangan.length}/{BATAS_KARAKTER}
          </em>
        </span>
        <input
          className="input"
          type="text"
          placeholder={adalahPemasukan ? 'Contoh: Uang saku bulanan' : 'Contoh: Makan siang di kantin'}
          value={keterangan}
          onChange={(event) => setKeterangan(event.target.value)}
        />
      </label>
      {terlaluPanjang && (
        <p className="galat">Keterangan terlalu panjang. Persingkat sampai {BATAS_KARAKTER} karakter.</p>
      )}

      <label className="bidang">
        <span className="bidang-label">Nominal</span>
        <div className="input-uang">
          <span>Rp</span>
          <input
            type="number"
            inputMode="numeric"
            min="1"
            placeholder="0"
            value={nominal}
            onChange={(event) => setNominal(event.target.value)}
          />
        </div>
      </label>
      {nominalSalah && <p className="galat">Nominal harus berupa angka lebih dari 0.</p>}

      <button
        className={adalahPemasukan ? 'tombol tombol-masuk' : 'tombol tombol-keluar'}
        type="submit"
        disabled={tidakValid}
      >
        {adalahPemasukan ? 'Catat pemasukan' : 'Catat pengeluaran'}
      </button>
    </form>
  );
}

export default FormTransaksi;
