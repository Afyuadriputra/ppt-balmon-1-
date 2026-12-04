import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import PrakomActivityTags from '../components/prakom/PrakomActivityTags';
import { IconLayers } from '../components/Icons';

interface SlideProps {
  nav?: string;
  notes?: string;
}

const CMS_GROUPS = [
  'Auth & Manajemen Sesi',
  'Dashboard Admin',
  'Berita & Edukasi',
  'Video Unggulan & Media',
  'Dokumen Informasi Publik & PPID',
  'Katalog & Portal Layanan',
  'FAQ & Pengaduan',
  'Organisasi, Personel & Penugasan',
  'Hero Beranda & Kontak',
  'Wilayah Kab/Kota, Spektrum & Kinerja',
  'Manajemen Pengguna & Audit Log',
];

export default function Slide07AdminCms({
  nav = 'Admin CMS',
  notes = 'Admin Content Management System (EV-CMS-01) telah dibangun menggunakan SvelteKit terintegrasi dengan backend Rust Axum dan PostgreSQL. Mencakup 23 kelompok fitur, 4 role RBAC, dan alur editorial Draft -> Review -> Published -> Archived. Laporan M1-M8 mencatat 28 layar desktop/mobile (320-1920 px), 27/27 unit tests PASS, dan 11/11 full-stack E2E PASS. Karena screenshot aktual CMS belum tersedia di workspace PPT, diagram di layar berlabel ilustrasi konseptual.',
}: SlideProps) {
  return (
    <Slide full nav={nav} notes={notes}>
      <div
        style={{
          padding: 'var(--gutter-y) var(--gutter)',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 10 }}>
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
                <IconLayers style={{ width: 14, height: 14 }} />
                PROYEK E · ADMIN CONTENT MANAGEMENT SYSTEM (EV-CMS-01)
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="headline"
                style={{ fontSize: 'clamp(22px, 3.2vw, 38px)', margin: '4px 0 4px' }}
              >
                Admin CMS, RBAC &amp; <span className="accent-text">Alur Editorial</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ fontSize: 'clamp(12.5px, 1.25vw, 15px)', color: 'var(--fg-muted)', margin: 0 }}>
                23 kelompok fitur pengelolaan konten, 4 role RBAC, dan pengujian 28 layar (320–1920 px).
              </p>
            </Reveal>
          </div>

          <PrakomActivityTags activityIds={[25, 46, 49, 51]} />
        </div>

        {/* Conceptual Functional Diagram (explicitly labeled) */}
        <div
          style={{
            background: 'rgba(11, 27, 50, 0.78)',
            border: '1px solid rgba(87, 213, 245, 0.25)',
            borderRadius: 'var(--radius)',
            padding: '14px 16px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 14,
          }}
        >
          {/* Left: Conceptual Feature Map & Workflow */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC' }}>
                Diagram Fungsional Konseptual (Tanpa Mockup Palsu)
              </span>
              <span style={{ fontSize: 10, color: '#FBBF24', fontFamily: 'var(--font-mono)' }}>
                ILUSTRASI KONSEP
              </span>
            </div>

            {/* Editorial Workflow */}
            <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)', border: '1px solid rgba(74, 222, 128, 0.3)' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: '#4ADE80', marginBottom: 4 }}>
                ALUR EDITORIAL TERUJI (3 ROLE)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#F8FAFC' }}>
                <span>Draft</span>
                <span style={{ color: '#57D5F5' }}>→</span>
                <span>Review</span>
                <span style={{ color: '#57D5F5' }}>→</span>
                <span>Published</span>
                <span style={{ color: '#57D5F5' }}>→</span>
                <span>Archived</span>
              </div>
            </div>

            {/* 4 RBAC Roles */}
            <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: '#38BDF8', marginBottom: 5 }}>
                4 ROLE RBAC TERIMPLEMENTASI
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {['super_admin', 'reviewer_publisher', 'content_editor', 'data_operator'].map((r) => (
                  <span
                    key={r}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      padding: '2px 7px',
                      borderRadius: 5,
                      background: 'rgba(56, 189, 248, 0.14)',
                      color: '#E0F2FE',
                    }}
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>

            {/* Test Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              <div style={{ padding: '8px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)', textAlign: 'center' }}>
                <div style={{ fontSize: 17, fontWeight: 700, color: '#57D5F5' }}>28</div>
                <div style={{ fontSize: 10, color: '#94A3B8' }}>Layar Diperiksa</div>
              </div>
              <div style={{ padding: '8px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)', textAlign: 'center' }}>
                <div style={{ fontSize: 17, fontWeight: 700, color: '#4ADE80' }}>27/27</div>
                <div style={{ fontSize: 10, color: '#94A3B8' }}>Unit Tests PASS</div>
              </div>
              <div style={{ padding: '8px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)', textAlign: 'center' }}>
                <div style={{ fontSize: 17, fontWeight: 700, color: '#FBBF24' }}>11/11</div>
                <div style={{ fontSize: 10, color: '#94A3B8' }}>E2E (50,5 dtk)</div>
              </div>
            </div>
          </div>

          {/* Right: Feature Scope Grouping */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC' }}>
              Pengelompokan Cakupan Fitur Admin CMS (23 Fitur)
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {CMS_GROUPS.map((grp) => (
                <span
                  key={grp}
                  style={{
                    fontSize: 11,
                    padding: '4px 8px',
                    borderRadius: 6,
                    background: 'rgba(8, 24, 39, 0.85)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#CBD5E1',
                  }}
                >
                  {grp}
                </span>
              ))}
            </div>
            <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 4, lineHeight: 1.45 }}>
              Tercatat 0 svelte-check errors/warnings, 0 ESLint errors, production build PASS, serta zero horizontal overflow pada 8 viewport uji (320–1920 px).
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
