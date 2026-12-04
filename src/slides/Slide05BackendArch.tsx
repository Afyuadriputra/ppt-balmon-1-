import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import PrakomActivityTags from '../components/prakom/PrakomActivityTags';
import { IconRust } from '../components/Icons';

interface SlideProps {
  nav?: string;
  notes?: string;
}

const BACKEND_MODULES = [
  'auth',
  'contacts',
  'coverage',
  'institution',
  'media',
  'performance',
  'public_api',
  'public_info',
  'publications',
  'services',
  'site_content',
];

export default function Slide05BackendArch({
  nav = 'Backend Rust Axum',
  notes = 'Berbeda dari tahap perencanaan awal yang membandingkan Rust Axum dengan Python FastAPI, snapshot source code membuktikan bahwa backend telah diimplementasikan menggunakan Rust Edition 2024 dan Axum 0.8 dengan Tokio, SeaORM 2, PostgreSQL 17, dan Moka Cache 0.12. Arsitektur menggunakan Feature-Based Modular Monolith dengan 4 lapisan Clean Architecture di mana lapisan Domain tetap terisolasi dari detail Infrastructure.',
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
          gap: 14,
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
                  color: '#FBBF24',
                }}
              >
                <IconRust style={{ width: 14, height: 14 }} />
                PROYEK C · IMPLEMENTASI BACKEND AKTUAL (EV-BE-01)
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="headline"
                style={{ fontSize: 'clamp(22px, 3.2vw, 38px)', margin: '4px 0 4px' }}
              >
                Backend <span className="accent-text">Rust Axum</span> Modular Monolith
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ fontSize: 'clamp(12.5px, 1.25vw, 15px)', color: 'var(--fg-muted)', margin: 0 }}>
                Bukan lagi sekadar rancangan: Rust Edition 2024, Axum 0.8, Tokio 1, SeaORM 2, PostgreSQL 17, &amp; Moka Cache 0.12.
              </p>
            </Reveal>
          </div>

          <PrakomActivityTags activityIds={[9, 10, 45, 46, 47]} />
        </div>

        {/* Clean Architecture & Request Flow */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 14,
          }}
        >
          {/* Left: 4-Layer Clean Architecture */}
          <div
            style={{
              background: 'rgba(11, 27, 50, 0.78)',
              border: '1px solid rgba(87, 213, 245, 0.24)',
              borderRadius: 'var(--radius)',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#F8FAFC' }}>
              Pragmatic Clean Architecture (4 Lapisan)
            </div>
            <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 2 }}>
              Alur request: Presentation → Application → Domain ← Infrastructure (Domain bebas ketergantungan infrastruktur)
            </div>

            {[
              { name: '1. Presentation Layer', desc: 'Public & Admin REST API routes, Tower HTTP middleware, standardized response & error handling', color: '#57D5F5' },
              { name: '2. Application Layer', desc: 'Use cases bisnis, pagination, autentikasi, otorisasi RBAC, & orkestrasi CMS', color: '#38BDF8' },
              { name: '3. Domain Layer', desc: 'Entitas & aturan bisnis inti (framework-agnostic, tidak bergantung pada DB/HTTP)', color: '#4ADE80' },
              { name: '4. Infrastructure Layer', desc: 'PostgreSQL pool, SeaORM repositories, Moka in-memory cache, static adapter, & audit writer', color: '#FBBF24' },
            ].map((layer) => (
              <div
                key={layer.name}
                style={{
                  padding: '8px 10px',
                  borderRadius: 8,
                  background: 'rgba(8, 24, 39, 0.85)',
                  borderLeft: `3px solid ${layer.color}`,
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: layer.color }}>{layer.name}</div>
                <div style={{ fontSize: 11, color: '#CBD5E1', marginTop: 2 }}>{layer.desc}</div>
              </div>
            ))}
          </div>

          {/* Right: 11 Module Directories & Key Capabilities */}
          <div
            style={{
              background: 'rgba(11, 27, 50, 0.78)',
              border: '1px solid rgba(251, 191, 36, 0.25)',
              borderRadius: 'var(--radius)',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#F8FAFC' }}>
              Inventaris Direktori Modul (Snapshot Source)
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {BACKEND_MODULES.map((mod) => (
                <span
                  key={mod}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11.5,
                    padding: '4px 9px',
                    borderRadius: 6,
                    background: 'rgba(8, 24, 39, 0.9)',
                    border: '1px solid rgba(87, 213, 245, 0.25)',
                    color: '#57D5F5',
                  }}
                >
                  {mod}
                </span>
              ))}
            </div>

            <div
              style={{
                marginTop: 4,
                padding: '10px 12px',
                borderRadius: 8,
                background: 'rgba(8, 24, 39, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#4ADE80', marginBottom: 4 }}>
                Kapabilitas Terimplementasi pada Source
              </div>
              <div style={{ fontSize: 11.5, color: '#CBD5E1', lineHeight: 1.5 }}>
                • Public &amp; Admin REST API · Readiness checks · Structured logging &amp; Tracing 0.1<br />
                • Argon2 0.5 · Validator 0.21 · Serde 1 · UUID 1 · Tower 0.5 / Tower HTTP 0.6<br />
                • Migrasi DB, canonical seeding, media management, &amp; audit logging
              </div>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
