import type { EvidenceItem } from './types';

/**
 * Public-safe evidence registry derived strictly from the verified project snapshot
 * (Commit 51854437ee3066ec4721f27e296b60da4e4c3532, 2026-11-25) and local PPT artifacts.
 * Contains NO private repo paths, credentials, internal hostnames, or raw sensitive logs.
 */
export const EVIDENCE_ITEMS: EvidenceItem[] = [
  {
    id: 'EV-RADIO-01',
    title: 'Otomasi Monitoring Spektrum Radio (Python + FLRig XML-RPC)',
    projectArea: 'Otomasi Monitoring Radio',
    summary:
      'Skrip Python mengendalikan transceiver melalui protokol FLRig XML-RPC (VFO-A, mode AM) untuk daftar 62 entri stasiun gelombang pendek dengan durasi dengar 3 detik per frekuensi, verifikasi operator, dan pencatatan otomatis ke CSV 11 kolom.',
    evidenceType: 'PRESENTATION_REPORTED',
    verificationLabel: 'Terdokumentasi pada artefak lokal & presentasi',
    scope: 'Workflow pemindaian frekuensi semi-otomatis dan ekspor log CSV terstruktur.',
    limitations: [
      'Verifikasi siaran masih dilakukan secara manual oleh operator.',
      'Belum terdapat bukti deteksi audio otomatis penuh.',
      'Tidak mengklaim 62 entri sebagai 62 siaran yang berhasil diterima maupun persentase penghematan waktu.',
    ],
    publicationEligible: true,
  },
  {
    id: 'EV-FE-01',
    title: 'Portal Website Publik Balmon (SvelteKit 2 + Svelte 5 + Tailwind v4)',
    projectArea: 'Portal Website Publik & Arsitektur Frontend',
    summary:
      'Portal publik responsif dengan 11 rute publik, 7 seksi beranda, 22 canonical JSON dalam 8 domain bisnis, validasi JSON Schema, Repository Provider Pattern (Static & API reader), komponen peta Riau D3-Geo, serta laporan pengujian Vitest 108/108 PASS dan svelte-check 0 errors.',
    evidenceType: 'REPORT_DOCUMENTED',
    verificationLabel: 'Terdokumentasi dalam laporan arsitektur & M4',
    scope: 'Frontend publik, Repository Provider abstraction, dan tampilan responsif desktop/mobile.',
    limitations: [
      'Dokumen arsitektur frontend berstatus PROPOSED — PENDING OWNER REVIEW.',
      'Visualisasi D3-Geo Riau belum otomatis membuktikan pemenuhan butir peta tematik rinci Prakom.',
      'Status website demo Vercel belum diklaim sebagai produksi resmi instansi.',
    ],
    publicationEligible: true,
  },
  {
    id: 'EV-BE-01',
    title: 'Implementasi Backend Rust Axum (Modular Monolith & Clean Architecture)',
    projectArea: 'Backend Balmon',
    summary:
      'Implementasi aktual backend menggunakan Rust (Edition 2024), Axum 0.8, Tokio, SeaORM 2, PostgreSQL 17, Moka Cache 0.12, Tower HTTP, Argon2, dan Validator pada 11 direktori modul bisnis dengan 4 lapisan Clean Architecture.',
    evidenceType: 'SOURCE_INSPECTED',
    verificationLabel: 'Terverifikasi dari snapshot source code backend',
    scope: 'Public REST API, Admin REST API, autentikasi, otorisasi, manajemen media, audit logging, dan cache.',
    date: '2026-11-25',
    limitations: [
      'Lingkungan eksekusi dan pengujian berasal dari snapshot pengembangan, bukan server produksi instansi.',
      'Arah dependency Clean Architecture memisahkan Domain dari Infrastructure.',
    ],
    publicationEligible: true,
  },
  {
    id: 'EV-DB-01',
    title: 'Database PostgreSQL, SeaORM Migrations & Integrasi Data Canonical',
    projectArea: 'Database & Data Integration',
    summary:
      'Skema relasional baseline 26 tabel, 3 berkas migrasi berversi, 22 canonical JSON (83 baris terseed ke 21 tabel dengan UUID deterministik & idempotent seed), 4 berkas static resource adapter, 24 public GET endpoints dalam 8 domain, serta 77 public-schema indexes pada laporan M6.',
    evidenceType: 'SOURCE_INSPECTED',
    verificationLabel: 'Terverifikasi dari snapshot migrasi, seeder & laporan M6',
    scope: 'Integrasi data canonical, skema DBML, migrasi, seeding, dan optimasi indeks.',
    limitations: [
      '26 tabel merupakan baseline schema sebelum migrasi tambahan.',
      'Sebagian data tetap dilayani melalui static resource adapter, bukan seluruh 22 JSON masuk tabel DB.',
      'Belum ada klaim persentase peningkatan performa karena tidak ada baseline before/after.',
    ],
    publicationEligible: true,
  },
  {
    id: 'EV-CMS-01',
    title: 'Admin Content Management System (SvelteKit + PostgreSQL + RBAC)',
    projectArea: 'Admin CMS',
    summary:
      'Aplikasi Admin CMS dengan 23 kelompok fitur, 4 role RBAC (super_admin, reviewer_publisher, content_editor, data_operator), alur editorial Draft → Review → Published → Archived, 28 layar diperiksa (desktop & mobile 320–1920 px), 27/27 unit tests PASS, dan 11/11 full-stack E2E PASS (50,5 detik).',
    evidenceType: 'REPORT_DOCUMENTED',
    verificationLabel: 'Terdokumentasi pada laporan M1–M8 & acceptance matrix',
    scope: 'Manajemen konten, media, pengguna, audit log, dan pengujian lintas viewport.',
    limitations: [
      'Screenshot aktual Admin CMS tidak tersedia di workspace PPT; visualisasi menggunakan diagram konseptual.',
      'Permission matrix lengkap di luar 4 role dan skenario uji tercatat belum tersedia.',
    ],
    publicationEligible: true,
  },
  {
    id: 'EV-SEC-01',
    title: 'Kontrol Keamanan Aplikasi & Integritas Data',
    projectArea: 'Keamanan & Kualitas Sistem',
    summary:
      'Implementasi Argon2id hashing, persistent DB-backed session cookies (HTTP-only, SameSite), RBAC 4 role, CSRF protection, CORS policy, rate limiting, security headers, validasi signature/MIME upload & path traversal guard, serta atomic audit logging. Tercatat M6 security hardening 5/5 PASS & negative security checks 9/9 PASS.',
    evidenceType: 'SOURCE_INSPECTED',
    verificationLabel: 'Terverifikasi pada middleware source & laporan uji negatif',
    scope: 'Kontrol keamanan tingkat aplikasi dan integritas transaksi pada lingkungan pengujian.',
    limitations: [
      'Tidak mengklaim sistem 100% aman atau bebas seluruh kerentanan.',
      'Keamanan lingkungan produksi instansi belum diverifikasi.',
      'Kelompok uji 5/5 dan 9/9 berpotensi memiliki overlap sehingga tidak dijumlahkan.',
    ],
    publicationEligible: true,
  },
  {
    id: 'EV-TEST-BE-01',
    title: 'Pengujian Fungsional Backend (167/167 Checks Lulus)',
    projectArea: 'Testing & Quality Assurance',
    summary:
      'Eksekusi pengujian fungsional backend pada 19 November 2026 terhadap 13 kelompok uji (A–M) dengan hasil 167/167 checks PASS (100%) dalam durasi 15,7 detik, ditambah laporan suite M1–M6 (40/40 Rust unit tests, 48/48 OpenAPI/Ajv response checks, 8/8 foundation integration).',
    evidenceType: 'TEST_RESULT_RECORDED',
    verificationLabel: 'Hasil pengujian tercatat (19 November 2026)',
    scope: 'Pengujian HTTP backend Rust Axum terhadap PostgreSQL pengujian terisolasi.',
    date: '2026-11-19',
    limitations: [
      'Pengujian dijalankan pada lingkungan pengujian terisolasi, tidak mencakup seluruh interaksi UI frontend.',
      'Suite M1–M6 tidak dijumlahkan langsung dengan 167 checks karena perbedaan cakupan dan potensi overlap.',
    ],
    publicationEligible: true,
  },
  {
    id: 'EV-PERF-01',
    title: 'Benchmark Performa Backend (Lingkungan Pengujian)',
    projectArea: 'Performance Benchmark',
    summary:
      'Pengukuran benchmark M1–M6 pada lingkungan pengujian: cold-cache public GET 6,9 ms (target < 200 ms), warm-cache p95 0,7 ms (target < 50 ms), concurrent throughput 1.777 req/detik dengan error rate 0,00%, serta Admin CRUD cycle p95 63,6 ms (target < 300 ms).',
    evidenceType: 'REPORT_DOCUMENTED',
    verificationLabel: 'Tercatat pada laporan implementasi M1–M6',
    scope: 'Pengukuran latensi dan konkurensi pada lingkungan pengujian.',
    limitations: [
      'Bukan angka performa server produksi instansi.',
      'Cold-cache single latency tidak dibandingkan langsung sebagai persentase peningkatan terhadap warm-cache p95.',
    ],
    publicationEligible: true,
  },
  {
    id: 'EV-DOC-01',
    title: 'Dokumentasi Teknis, User Guide & Operational Runbook',
    projectArea: 'Dokumentasi & Kesiapan Operasional',
    summary:
      'Paket dokumentasi lengkap meliputi blueprint backend/frontend, PRD/TRD Admin CMS, spesifikasi OpenAPI & integrasi, panduan pengguna (USER_GUIDE), dan operational runbook (lifecycle, health monitoring, migrasi, backup/recovery, incident response) dengan status laporan M1–M6 42/42 tasks.',
    evidenceType: 'REPORT_DOCUMENTED',
    verificationLabel: 'Tercatat pada indeks dokumentasi & laporan M1–M6',
    scope: 'Dokumentasi arsitektur, operasional, dan serah terima pengembangan.',
    limitations: [
      'Keberadaan runbook backup/recovery tidak membuktikan proses disaster recovery telah diuji secara penuh.',
      'Template deployment tersedia tetapi bukti deployment produksi instansi belum ada.',
    ],
    publicationEligible: true,
  },
];

export const EVIDENCE_MAP = new Map<string, EvidenceItem>(
  EVIDENCE_ITEMS.map((item) => [item.id, item])
);
