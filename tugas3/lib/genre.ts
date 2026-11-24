// lib/genre.ts
export function formatDurasi(menit: number) {
  const jam = Math.floor(menit / 60);
  const sisa = menit % 60;
  return sisa === 0 ? `${jam} jam` : `${jam} jam ${sisa} menit`;
}

// Rating skala 10 -> jumlah bintang skala 5
export function jumlahBintang(rating: number) {
  return Math.round(rating / 2);
}
