
import { formatRupiah } from './format';

function RingkasanSaldo({ pemasukan, pengeluaran, saldo, jumlahTransaksi }) {
  const total = pemasukan + pengeluaran;
  // Porsi pemasukan terhadap seluruh arus uang (0-100)
  const porsiPemasukan = total === 0 ? 0 : (pemasukan / total) * 100;
  const porsiPengeluaran = total === 0 ? 0 : 100 - porsiPemasukan;
  const defisit = saldo < 0;

  return (
    <section className="ringkasan" aria-label="Ringkasan saldo">
      <p className="ringkasan-label">Saldo kamu</p>

      <p className={defisit ? 'ringkasan-saldo defisit' : 'ringkasan-saldo'}>
        <span className="mata-uang">{defisit ? '-Rp' : 'Rp'}</span>
        {Math.abs(saldo).toLocaleString('id-ID')}
      </p>

      <p className="ringkasan-catatan">
        {jumlahTransaksi === 0
          ? 'Belum ada transaksi yang dicatat.'
          : defisit
          ? 'Pengeluaranmu sudah melebihi pemasukan.'
          : `Dari ${jumlahTransaksi} transaksi yang tercatat.`}
      </p>

      {/* Batang pembagi: lebar hijau & merah dihitung dari state */}
      <div className="batang" role="img" aria-label={`Pemasukan ${Math.round(porsiPemasukan)} persen, pengeluaran ${Math.round(porsiPengeluaran)} persen`}>
        <div className="batang-masuk" style={{ width: `${porsiPemasukan}%` }} />
        <div className="batang-keluar" style={{ width: `${porsiPengeluaran}%` }} />
      </div>

      <div className="ringkasan-rincian">
        <div>
          <span className="titik titik-hijau" />
          <small>Pemasukan</small>
          <strong>{formatRupiah(pemasukan)}</strong>
        </div>
        <div>
          <span className="titik titik-merah" />
          <small>Pengeluaran</small>
          <strong>{formatRupiah(pengeluaran)}</strong>
        </div>
      </div>
    </section>
  );
}

export default RingkasanSaldo;
