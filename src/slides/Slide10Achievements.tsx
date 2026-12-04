import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import { IconActivity } from '../components/Icons';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide10Achievements({
  nav = 'Capaian & Dampak',
  notes = 'Slide ini memisahkan secara jujur antara output nyata yang sudah dibangun, hasil terukur dari pengujian, potensi manfaat bagi Balmon Pekanbaru, serta pekerjaan yang masih memerlukan validasi resmi instansi dan deployment produksi. Tidak ada persentase efisiensi operasional yang dikarang.',
}: SlideProps) {
  const pillars = [
    {
      kicker: '1 · OUTPUT NYATA',
      title: 'Artefak yang Dihasilkan',
      color: '#57D5F5',
      items: [
        'Skrip otomasi radio Python + FLRig XML-RPC (62 entri, CSV 11 kolom)',
        'Portal Publik SvelteKit 2 (11 rute) & Admin CMS (23 kelompok fitur, 4 role RBAC)',
        'Backend Rust Axum (11 direktori modul) & skema PostgreSQL/SeaORM (26 tabel baseline)',
        'Paket dokumentasi arsitektur, PRD/TRD, OpenAPI, User Guide, & Operational Runbook',
      ],
    },
    {
      kicker: '2 · HASIL TERUKUR (LINGKUNGAN UJI)',
      title: 'Bukti Pengujian Tercatat',
      color: '#4ADE80',
      items: [
        '167/167 backend functional checks PASS (13 kelompok, 15,7 dtk, 19 Nov 2026)',
        '27/27 unit tests & 11/11 full-stack E2E Admin CMS PASS (28 layar, 320–1920 px)',
        '108/108 frontend Vitest PASS & 0 svelte-check errors (laporan M4)',
        'Cold-cache 6,9 ms · Warm-cache p95 0,7 ms · 1.777 req/s pada lingkungan uji',
      ],
    },
    {
      kicker: '3 · POTENSI MANFAAT INSTANSI',
      title: 'Nilai Strategis bagi Balmon',
      color: '#38BDF8',
      items: [
        'Standardisasi format pencatatan pemantauan spektrum gelombang pendek',
        'Kesiapan keterbukaan informasi publik & PPID yang terstruktur',
        'Alur publikasi konten internal yang terkontrol melalui review & audit log',
        'Fondasi teknis yang terdokumentasi untuk pengembangan lanjutan',
      ],
    },
    {
      kicker: '4 · MEMERLUKAN VALIDASI INSTANSI',
      title: 'Batasan & Tindak Lanjut',
      color: '#FBBF24',
      items: [
        'Pengesahan resmi dokumen arsitektur & persetujuan deployment produksi',
        'Verifikasi keamanan & uji disaster recovery (backup/restore) pada server instansi',
        'Konfirmasi kontribusi pribadi vs proyek oleh mentor magang',
        'Integrasi deteksi audio otomatis penuh & peta tematik spektrum GIS lanjutan',
      ],
    },
  ];

  return (
    <Slide full nav={nav} notes={notes}>
      <div
        style={{
          padding: 'var(--gutter-y) var(--gutter)',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 14,
        }}
      >
        <div>
          <Reveal>
            <div
              className="kicker"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: 'var(--primary)',
              }}
            >
              <IconActivity style={{ width: 14, height: 14 }} />
              EVALUASI KINERJA · PEMISAHAN OUTPUT, HASIL UJI &amp; VALIDASI
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              className="headline"
              style={{ fontSize: 'clamp(22px, 3.2vw, 38px)', margin: '4px 0 4px' }}
            >
              Capaian Kinerja &amp; <span className="accent-text">Dampak Pengembangan</span>
            </h2>
          </Reveal>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: 12,
          }}
        >
          {pillars.map((p) => (
            <div
              key={p.kicker}
              style={{
                padding: '14px 16px',
                borderRadius: 'var(--radius)',
                background: 'rgba(11, 27, 50, 0.78)',
                border: `1px solid ${p.color}40`,
              }}
            >
              <div style={{ fontSize: 10.5, fontWeight: 700, color: p.color, letterSpacing: '0.06em' }}>
                {p.kicker}
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#F8FAFC', margin: '3px 0 8px' }}>
                {p.title}
              </div>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: '#CBD5E1', lineHeight: 1.5 }}>
                {p.items.map((item, i) => (
                  <li key={i} style={{ marginBottom: 4 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  );
}
