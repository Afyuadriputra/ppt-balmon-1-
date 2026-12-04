import type { PrakomCompetency } from './types';

export const PRAKOM_COMPETENCIES: PrakomCompetency[] = [
  {
    id: 'COMP-ITE',
    name: 'IT Enterprise',
    group: 'Teknis',
    officialLevel: 'Ahli Pertama — Penerapan Dasar (KepmenPANRB SKJ.4/2024)',
    summary:
      'Memahami dan menerapkan dasar tata kelola arsitektur teknologi informasi yang selaras dengan proses bisnis dan tujuan instansi.',
    relevantExperience:
      'Penyusunan blueprint Modular Monolith 4-Layer Clean Architecture, pemetaan 8 domain bisnis Balmon, serta penyusunan roadmap pengembangan sistem bertahap.',
    relatedActivityIds: [7, 45, 52],
    gap: 'Belum terlibat dalam penyusunan tata kelola TI strategis tingkat instansi (SPBE / arsitektur enterprise menyeluruh).',
    learningTarget:
      'Memahami penyelarasan arsitektur aplikasi dengan pedoman SPBE dan proses bisnis pengawasan spektrum Balmon.',
    evidenceIds: ['EV-FE-01', 'EV-BE-01', 'EV-DOC-01'],
  },
  {
    id: 'COMP-ITSM',
    name: 'Manajemen Layanan TI',
    group: 'Teknis',
    officialLevel: 'Ahli Pertama — Penerapan Dasar (KepmenPANRB SKJ.4/2024)',
    summary:
      'Mengelola katalog layanan TI, penanganan permintaan layanan, serta pemeliharaan operasional layanan berbasis TI sesuai kebutuhan organisasi.',
    relevantExperience:
      'Penyusunan USER_GUIDE, OPERATIONAL_RUNBOOK, serta penyajian portal layanan publik & PPID pada website.',
    relatedActivityIds: [1, 2, 51],
    gap: 'Belum mengelola katalog layanan TI internal secara formal maupun sistem manajemen permintaan/insiden (helpdesk & SLA).',
    learningTarget:
      'Menyusun katalog layanan TI internal dan alur pengelolaan permintaan layanan (butir #1 & #2) dengan persetujuan mentor.',
    evidenceIds: ['EV-FE-01', 'EV-DOC-01'],
  },
  {
    id: 'COMP-DATA',
    name: 'Pengelolaan Data',
    group: 'Teknis',
    officialLevel: 'Ahli Pertama — Penerapan Dasar (KepmenPANRB SKJ.4/2024)',
    summary:
      'Melaksanakan perancangan model data, arsitektur data, integrasi data, administrasi DBMS, keamanan data, hingga dukungan analitik/BI.',
    relevantExperience:
      'Perancangan DBML 26 tabel baseline, 22 canonical JSON (83 rows), PostgreSQL + SeaORM migrations, deterministic seeder, 24 public GET endpoints, dan RBAC 4 role.',
    relatedActivityIds: [4, 7, 9, 10, 11, 12, 13, 16, 25],
    gap: 'Belum ada implementasi Business Intelligence (butir #5), rencana retensi data (#21), matriks klasifikasi kerahasiaan (#26), serta eksekusi backup/restore nyata (#18).',
    learningTarget:
      'Membangun dashboard analitik spektrum (BI), menyusun dokumen retensi & klasifikasi data, serta menguji prosedur backup-restore PostgreSQL.',
    evidenceIds: ['EV-DB-01', 'EV-BE-01', 'EV-SEC-01'],
  },
  {
    id: 'COMP-RISK',
    name: 'Manajemen Risiko TI',
    group: 'Teknis',
    officialLevel: 'Ahli Pertama — Penerapan Dasar (KepmenPANRB SKJ.4/2024)',
    summary:
      'Mengidentifikasi, menganalisis, dan menerapkan kontrol mitigasi risiko pada aset, sistem informasi, dan keamanan data instansi.',
    relevantExperience:
      'Implementasi kontrol keamanan aplikasi (Argon2id, HTTP-only session, RBAC, CSRF, CORS, rate limiting, validasi upload) dan pengujian skenario negatif (9/9 PASS).',
    relatedActivityIds: [24, 25, 27, 49, 50],
    gap: 'Belum menyusun risk register formal maupun melakukan pengumpulan data audit TI secara terstruktur (butir #27).',
    learningTarget:
      'Menyusun checklist pengumpulan data audit TI dan matriks risiko keamanan aplikasi untuk sistem Balmon.',
    evidenceIds: ['EV-SEC-01', 'EV-TEST-BE-01'],
  },
  {
    id: 'COMP-INFRA',
    name: 'Infrastruktur TI',
    group: 'Teknis',
    officialLevel: 'Ahli Pertama — Penerapan Dasar (KepmenPANRB SKJ.4/2024)',
    summary:
      'Mengelola komponen perangkat keras, sistem jaringan komputer kompleks, server, serta pemantauan kinerja dan keamanan infrastruktur.',
    relevantExperience:
      'Penyiapan template konfigurasi deployment, health readiness checks, dan pengujian benchmark latensi/konkurensi pada lingkungan uji.',
    relatedActivityIds: [28, 31, 33, 38, 39, 44, 53],
    gap: 'Belum terdapat bukti keterlibatan langsung dalam perancangan, pengamanan, atau pengujian jaringan komputer kompleks maupun administrasi server produksi.',
    learningTarget:
      'Mempelajari administrasi server, topologi jaringan kantor/monitoring, serta pemantauan kesehatan infrastruktur TI secara langsung bersama tim teknis.',
    evidenceIds: ['EV-BE-01', 'EV-PERF-01', 'EV-DOC-01'],
  },
  {
    id: 'COMP-SIM',
    name: 'Sistem Informasi & Multimedia',
    group: 'Teknis',
    officialLevel: 'Ahli Pertama — Penerapan Dasar (KepmenPANRB SKJ.4/2024)',
    summary:
      'Merancang, membangun, menguji, mendokumentasikan, dan memelihara sistem informasi serta mengolah data spasial/multimedia sesuai kebutuhan instansi.',
    relevantExperience:
      'Pengembangan skrip otomasi Python + FLRig, portal publik SvelteKit, backend Rust Axum, Admin CMS (28 layar), 167/167 backend functional checks, dan 11/11 E2E.',
    relatedActivityIds: [45, 46, 47, 48, 49, 50, 51, 52, 54, 55, 57],
    gap: 'Pengolahan data spasial rinci (GIS tematik spektrum), deteksi audio otomatis penuh, dan butir multimedia kompleks belum terpenuhi.',
    learningTarget:
      'Mengembangkan otomasi deteksi sinyal audio (RMS/dBFS) dan peta tematik GIS pengawasan frekuensi 12 kab/kota se-Riau.',
    evidenceIds: ['EV-RADIO-01', 'EV-FE-01', 'EV-BE-01', 'EV-CMS-01', 'EV-TEST-BE-01'],
  },
];
