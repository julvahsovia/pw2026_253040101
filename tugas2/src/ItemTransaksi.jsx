
import { formatRupiah, formatTanggal } from './format';

function ItemTransaksi({ transaksi, onHapus }) {
  const adalahPemasukan = transaksi.jenis === 'pemasukan';

  return (
    <li className={adalahPemasukan ? 'item item-masuk' : 'item item-keluar'}>
      {/* Ikon panah: naik = pemasukan, turun = pengeluaran */}
      <span className="ikon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {adalahPemasukan ? (
            <path d="M12 19V5M5 12l7-7 7 7" />
          ) : (
            <path d="M12 5v14M5 12l7 7 7-7" />
          )}
        </svg>
      </span>

      <div className="item-teks">
        <span className="item-nama">{transaksi.keterangan}</span>
        <small className="item-tanggal">{formatTanggal(transaksi.tanggal)}</small>
      </div>

      {}
      <strong className={adalahPemasukan ? 'nominal nominal-hijau' : 'nominal nominal-merah'}>
        {adalahPemasukan ? '+' : '-'}
        {formatRupiah(transaksi.nominal)}
      </strong>

      <button
        className="hapus"
        onClick={() => onHapus(transaksi.id)}
        aria-label={`Hapus transaksi ${transaksi.keterangan}`}
      >
        Hapus
      </button>
    </li>
  );
}

export default ItemTransaksi;
