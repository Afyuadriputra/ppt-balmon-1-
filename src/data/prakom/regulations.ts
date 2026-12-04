import type { RegulationReference } from './types';

export const MAPPING_DISCLAIMER =
  'Pemetaan ini digunakan sebagai instrumen evaluasi pengalaman magang dan perencanaan pembelajaran. Pemetaan bukan penetapan angka kredit, hasil uji kompetensi, atau pengakuan resmi jabatan fungsional Pranata Komputer.';

export const REGULATIONS: RegulationReference[] = [
  {
    id: 'REG-32-2020',
    shortTitle: 'PermenPANRB No. 32 Tahun 2020',
    fullTitle:
      'Peraturan Menteri Pendayagunaan Aparatur Negara dan Reformasi Birokrasi Nomor 32 Tahun 2020 tentang Jabatan Fungsional Pranata Komputer',
    url: 'https://peraturan.bpk.go.id/Details/143727/permen-pan-rb-no-32-tahun-2020',
    keyArticles: [
      'Pasal 7 (Unsur dan Sub-Unsur Kegiatan)',
      'Pasal 8 ayat (2) huruf a (64 Butir Kegiatan Ahli Pertama)',
      'Pasal 10 ayat (2) huruf a (Hasil Kerja Tugas Jabatan Ahli Pertama)',
    ],
    roleInMapping:
      'Referensi historis 64 butir kegiatan dan satuan hasil kerja untuk memetakan pengalaman teknis proyek magang.',
    legalNote:
      'Ketentuan penilaian angka kredit dan DUPAK konvensional telah dicabut sebagian oleh PermenPANRB No. 1 Tahun 2023; daftar 64 butir digunakan sebagai taksonomi referensi pembelajaran.',
  },
  {
    id: 'REG-01-2023',
    shortTitle: 'PermenPANRB No. 1 Tahun 2023',
    fullTitle:
      'Peraturan Menteri Pendayagunaan Aparatur Negara dan Reformasi Birokrasi Nomor 1 Tahun 2023 tentang Jabatan Fungsional',
    url: 'https://peraturan.bpk.go.id/Details/240815/permen-pan-rb-no-1-tahun-2023',
    keyArticles: [
      'Pengelolaan kinerja berbasis ekspektasi dan hasil kerja (SKP)',
      'Konversi predikat evaluasi kinerja ke angka kredit',
      'Pasal 62 (Pencabutan ketentuan angka kredit konvensional)',
    ],
    roleInMapping:
      'Menjadi landasan bahwa penilaian kinerja fungsional saat ini berfokus pada output nyata dan ekspektasi instansi, bukan sekadar pengumpulan butir administratif.',
    legalNote:
      'Berlaku sebagai kerangka tata kelola jabatan fungsional terkini di instansi pemerintah.',
  },
  {
    id: 'REG-SKJ4-2024',
    shortTitle: 'KepmenPANRB No. SKJ.4 Tahun 2024',
    fullTitle:
      'Keputusan Menteri Pendayagunaan Aparatur Negara dan Reformasi Birokrasi Nomor SKJ.4 Tahun 2024 tentang Standar Kompetensi Jabatan Fungsional Pranata Komputer',
    url: 'https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-skj4-tahun-2024-tenta-1827',
    keyArticles: [
      'Ikhtisar Jabatan Pranata Komputer Ahli Pertama',
      '6 Domain Kompetensi Teknis (IT Enterprise, Manajemen Layanan TI, Pengelolaan Data, Manajemen Risiko TI, Infrastruktur TI, Sistem Informasi & Multimedia)',
    ],
    roleInMapping:
      'Acuan utama struktur mind map kompetensi dan perumusan target pembelajaran pasca-magang.',
    legalNote:
      'Ditetapkan 14 Mei 2024 sebagai pedoman standar kompetensi teknis, manajerial, dan sosial kultural JF Pranata Komputer.',
  },
];
