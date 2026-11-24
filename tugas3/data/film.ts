// data/film.ts
// Data film sungguhan (10 film, semuanya punya poster). Rating = perkiraan rating IMDb (skala 10).
export type Genre = 'Aksi' | 'Fiksi Ilmiah' | 'Drama' | 'Animasi' | 'Horor';

export type Film = {
  id: string;
  judul: string;
  genre: Genre;
  sinopsis: string;
  sutradara: string;
  tahun: number;
  durasi: number; // menit
  penyuka: number;
  rating: number;
  negara: string;
  poster: string; // lokasi gambar di folder public, contoh: '/poster/inception.jpg'
};

export const daftarGenre: Genre[] = ['Aksi', 'Fiksi Ilmiah', 'Drama', 'Animasi', 'Horor'];

export const daftarFilm: Film[] = [
  {
    id: 'the-dark-knight',
    judul: 'The Dark Knight',
    genre: 'Aksi',
    sinopsis:
      'Batman, Jim Gordon, dan Harvey Dent berusaha membersihkan Gotham dari kejahatan, namun harus menghadapi Joker yang ingin menebar kekacauan.',
    sutradara: 'Christopher Nolan',
    tahun: 2008,
    durasi: 152,
    penyuka: 130,
    rating: 9.0,
    poster: '/poster/the-dark-knight.jpg',
    negara: 'Amerika Serikat',
  },
  {
    id: 'mad-max-fury-road',
    judul: 'Mad Max: Fury Road',
    genre: 'Aksi',
    sinopsis:
      'Di gurun pasca-kiamat, Max bergabung dengan Imperator Furiosa yang membawa kabur para istri seorang tiran bernama Immortan Joe, memicu kejar-kejaran truk perang yang brutal.',
    sutradara: 'George Miller',
    tahun: 2015,
    durasi: 120,
    penyuka: 104,
    rating: 8.1,
    poster: '/poster/mad-max-fury-road.jpg',
    negara: 'Australia',
  },
  {
    id: 'the-raid',
    judul: 'The Raid',
    genre: 'Aksi',
    sinopsis:
      'Rama dan pasukan khusus polisi menyerbu gedung apartemen di Jakarta yang dikuasai seorang gembong narkoba, lalu terjebak dan harus bertarung lantai demi lantai untuk keluar hidup-hidup.',
    sutradara: 'Gareth Evans',
    tahun: 2011,
    durasi: 101,
    penyuka: 121,
    rating: 7.6,
    poster: '/poster/the-raid.jpg',
    negara: 'Indonesia',
  },
  {
    id: 'inception',
    judul: 'Inception',
    genre: 'Fiksi Ilmiah',
    sinopsis:
      'Seorang pencuri yang mencuri rahasia lewat mimpi mendapat tugas terbalik: menanamkan sebuah ide ke dalam pikiran target.',
    sutradara: 'Christopher Nolan',
    tahun: 2010,
    durasi: 148,
    penyuka: 118,
    rating: 8.8,
    poster: '/poster/inception.jpg',
    negara: 'Amerika Serikat',
  },
  {
    id: 'interstellar',
    judul: 'Interstellar',
    genre: 'Fiksi Ilmiah',
    sinopsis:
      'Sekelompok astronot melewati lubang cacing untuk mencari planet baru yang layak huni bagi umat manusia yang terancam punah.',
    sutradara: 'Christopher Nolan',
    tahun: 2014,
    durasi: 169,
    penyuka: 112,
    rating: 8.7,
    poster: '/poster/interstellar.jpg',
    negara: 'Amerika Serikat',
  },
  {
    id: 'the-matrix',
    judul: 'The Matrix',
    genre: 'Fiksi Ilmiah',
    sinopsis:
      'Seorang peretas bernama Neo mengetahui bahwa dunia yang ia kenal hanyalah simulasi buatan mesin, lalu bergabung dengan kelompok pemberontak untuk melawannya.',
    sutradara: 'Lana & Lilly Wachowski',
    tahun: 1999,
    durasi: 136,
    penyuka: 109,
    rating: 8.7,
    poster: '/poster/the-matrix.jpg',
    negara: 'Amerika Serikat',
  },
  {
    id: 'the-shawshank-redemption',
    judul: 'The Shawshank Redemption',
    genre: 'Drama',
    sinopsis:
      'Seorang bankir yang dihukum penjara atas kejahatan yang tidak ia lakukan menemukan harapan dan persahabatan di dalam penjara Shawshank.',
    sutradara: 'Frank Darabont',
    tahun: 1994,
    durasi: 142,
    penyuka: 125,
    rating: 9.3,
    poster: '/poster/the-shawshank-redemption.jpg',
    negara: 'Amerika Serikat',
  },
  {
    id: 'forrest-gump',
    judul: 'Forrest Gump',
    genre: 'Drama',
    sinopsis:
      'Kisah hidup Forrest Gump, pria berhati tulus yang tanpa sengaja terlibat dalam berbagai peristiwa besar sejarah Amerika sambil terus menanti cinta sejatinya, Jenny.',
    sutradara: 'Robert Zemeckis',
    tahun: 1994,
    durasi: 142,
    penyuka: 115,
    rating: 8.8,
    poster: '/poster/forrest-gump.jpg',
    negara: 'Amerika Serikat',
  },
  {
    id: 'coco',
    judul: 'Coco',
    genre: 'Animasi',
    sinopsis:
      'Miguel, bocah yang bercita-cita menjadi musisi, tanpa sengaja masuk ke Dunia Arwah saat perayaan Día de Muertos dan mengungkap rahasia sejarah keluarganya.',
    sutradara: 'Lee Unkrich',
    tahun: 2017,
    durasi: 105,
    penyuka: 108,
    rating: 8.4,
    poster: '/poster/coco.jpg',
    negara: 'Amerika Serikat',
  },
  {
    id: 'pengabdi-setan',
    judul: 'Pengabdi Setan',
    genre: 'Horor',
    sinopsis:
      'Setelah sang ibu meninggal karena sakit misterius, Rini dan adik-adiknya mulai diteror kejadian gaib di rumah mereka yang terpencil.',
    sutradara: 'Joko Anwar',
    tahun: 2017,
    durasi: 107,
    penyuka: 110,
    rating: 6.6,
    poster: '/poster/pengabdi-setan.jpg',
    negara: 'Indonesia',
  },
];
