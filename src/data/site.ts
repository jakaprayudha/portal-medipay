const phone = '6282166524717';
const text = 'Halo Admin SehatDigital, saya ingin tahu lebih lanjut tentang Medipay.';

export const site = {
  title: 'Medipay: pembayaran pasien yang tersambung ke SIMRS',
  description:
    'Medipay menghubungkan SIMRS dengan QRIS, virtual account, dan link pembayaran. Pasien bayar dari HP, status lunas kembali otomatis ke kasir.',
  wa: `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
  phone: '+62 821-6652-4717',
  email: 'halo@sehatdigital.id',
};

export const nav = [
  { href: '#cara-kerja', label: 'Cara kerja' },
  { href: '#fitur', label: 'Fitur' },
  { href: '#faskes', label: 'Untuk faskes' },
  { href: '#integrasi', label: 'Integrasi' },
  { href: '#faq', label: 'FAQ' },
];

export const faq = [
  {
    q: 'Apakah kami harus mengganti SIMRS?',
    a: 'Tidak. Medipay bekerja di samping SIMRS yang sudah berjalan. SIMRS mengirim tagihan lewat API dan menerima kembali status pembayarannya.',
  },
  {
    q: 'Apakah kami perlu mengurus kerja sama dengan tiap bank?',
    a: 'Tidak satu per satu, termasuk untuk e-wallet. Anda cukup terhubung ke Medipay, lalu tim kami mendampingi pendaftaran dan aktivasi metode pembayaran yang dibutuhkan.',
  },
  {
    q: 'Siapa yang memproses transaksinya?',
    a: 'Transaksi diproses oleh mitra pembayaran berizin. Medipay menangani sambungan antara proses itu dengan tagihan di SIMRS Anda.',
  },
  {
    q: 'Berapa biaya dan kapan dana dicairkan?',
    a: 'Biaya dan jadwal pencairan mengikuti metode pembayaran serta volume transaksi faskes. Rinciannya kami sampaikan dalam penawaran sebelum Anda memutuskan.',
  },
  {
    q: 'Bagaimana dengan pasien yang tetap ingin bayar tunai?',
    a: 'Kasir tetap melayani tunai di SIMRS seperti biasa. Medipay menambah pilihan bayar, tidak menghapus yang lama.',
  },
  {
    q: 'Bisa dicoba dulu sebelum dipakai ke pasien?',
    a: 'Bisa. Tim IT dapat menguji alur tagihan dan notifikasi di lingkungan uji sebelum transaksi sungguhan dibuka.',
  },
];
