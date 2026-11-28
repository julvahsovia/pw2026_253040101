export function formatDurasi(menit: number) {
  const jam = Math.floor(menit / 60);
  const sisa = menit % 60;
  return sisa === 0 ? `${jam} jam` : `${jam} jam ${sisa} menit`;
}

export function jumlahBintang(rating: number) {
  return Math.round(rating / 2);
}
