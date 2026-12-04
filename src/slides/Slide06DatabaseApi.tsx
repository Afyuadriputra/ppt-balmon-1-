import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import PrakomActivityTags from '../components/prakom/PrakomActivityTags';
import { IconDatabase } from '../components/Icons';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide06DatabaseApi({
  nav = 'Database & API',
  notes = 'Slide ini memaparkan integrasi database PostgreSQL dan SeaORM 2 pada proyek D (EV-DB-01). Skema baseline mencatat 26 tabel relasional, 3 migrasi berversi, 22 canonical JSON dengan 83 baris terseed secara idempotent ke 21 tabel tujuan, serta 4 static resource adapters (functions, homepage, legal-bases, profile) yang melayani Public API. Tercatat pula 77 public-schema indexes dan 24 public GET endpoints dalam 8 domain.',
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
                  color: 'var(--primary)',
                }}
              >
                <IconDatabase style={{ width: 14, height: 14 }} />
                PROYEK D · DATABASE &amp; INTEGRASI DATA (EV-DB-01)
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="headline"
                style={{ fontSize: 'clamp(22px, 3.2vw, 38px)', margin: '4px 0 4px' }}
              >
                PostgreSQL, SeaORM &amp; <span className="accent-text">Canonical Parity</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ fontSize: 'clamp(12.5px, 1.25vw, 15px)', color: 'var(--fg-muted)', margin: 0 }}>
                Integrasi skema relasional, seeding deterministik, static resource adapter, dan 24 public GET endpoints.
              </p>
            </Reveal>
          </div>

          <PrakomActivityTags activityIds={[4, 7, 11, 12, 13, 16]} />
        </div>

        {/* Quantitative Baseline Metrics */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))',
            gap: 10,
          }}
        >
          {[
            { num: '26', label: 'Tabel Baseline DBML', sub: '+3 migrasi berversi', color: '#57D5F5' },
            { num: '83', label: 'Canonical Rows Terseed', sub: 'ke 21 tabel tujuan', color: '#4ADE80' },
            { num: '24', label: 'Public GET Endpoints', sub: 'dalam 8 domain API', color: '#38BDF8' },
            { num: '77', label: 'Public-Schema Indexes', sub: 'pada laporan M6', color: '#FBBF24' },
          ].map((m) => (
            <div
              key={m.label}
              style={{
                padding: '12px 14px',
                borderRadius: 10,
                background: 'rgba(11, 27, 50, 0.78)',
                border: '1px solid rgba(87, 213, 245, 0.22)',
              }}
            >
              <div style={{ fontSize: 26, fontWeight: 700, color: m.color, fontVariantNumeric: 'tabular-nums' }}>
                {m.num}
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC' }}>{m.label}</div>
              <div style={{ fontSize: 10.5, color: '#94A3B8', marginTop: 2 }}>{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Pipeline Visualization: Dual Path (Static Adapter + PostgreSQL/SeaORM) */}
        <div
          style={{
            background: 'rgba(11, 27, 50, 0.75)',
            border: '1px solid rgba(87, 213, 245, 0.24)',
            borderRadius: 'var(--radius)',
            padding: '14px 16px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 12,
          }}
        >
          <div style={{ padding: '10px 12px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: '#FBBF24' }}>JALUR A · STATIC RESOURCE ADAPTER</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#F8FAFC', marginTop: 2 }}>
              Canonical JSON → Static Adapter → Public API
            </div>
            <div style={{ fontSize: 11, color: '#CBD5E1', marginTop: 4 }}>
              4 berkas statis (<code>functions.json</code>, <code>homepage.json</code>, <code>legal-bases.json</code>, <code>profile.json</code>) dilayani langsung tanpa duplikasi ke tabel DB.
            </div>
          </div>

          <div style={{ padding: '10px 12px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)', border: '1px solid rgba(74, 222, 128, 0.3)' }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: '#4ADE80' }}>JALUR B · DATABASE-BACKED DATA</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#F8FAFC', marginTop: 2 }}>
              Validation &amp; Seeder → PostgreSQL → SeaORM → REST API
            </div>
            <div style={{ fontSize: 11, color: '#CBD5E1', marginTop: 4 }}>
              UUID deterministik, idempotent transactional seed, parity check 22/22, dan pemeriksaan query plan <code>EXPLAIN</code> (tanpa klaim % kenaikan tanpa baseline).
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
