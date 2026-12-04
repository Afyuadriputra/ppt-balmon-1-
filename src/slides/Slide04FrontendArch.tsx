import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import PrakomActivityTags from '../components/prakom/PrakomActivityTags';
import { IconLayers } from '../components/Icons';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide04FrontendArch({
  nav = 'Arsitektur Frontend',
  notes = 'Slide ini menjelaskan arsitektur frontend portal publik yang terdokumentasi pada laporan arsitektur frontend (berstatus PROPOSED - PENDING OWNER REVIEW). Static Canonical JSON dan REST API merupakan dua alternatif sumber data yang diakses melalui abstraksi Repository Provider, bukan pipeline berurutan. Laporan M4 juga mencatat Vitest 108/108 PASS dan svelte-check 0 errors.',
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
                <IconLayers style={{ width: 14, height: 14 }} />
                PROYEK B · ARSITEKTUR FRONTEND (EV-FE-01)
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="headline"
                style={{ fontSize: 'clamp(22px, 3.2vw, 38px)', margin: '4px 0 4px' }}
              >
                Modularitas <span className="accent-text">Repository Provider</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ fontSize: 'clamp(12.5px, 1.25vw, 15px)', color: 'var(--fg-muted)', margin: 0 }}>
                SvelteKit 2.63.0 · Svelte 5.56.1 · TypeScript 6.0.3 · Tailwind CSS 4.3.0 · Vite 8.0.16 · Noto Sans
              </p>
            </Reveal>
          </div>

          <PrakomActivityTags activityIds={[3, 6, 12, 45]} />
        </div>

        {/* Editable & Responsive Architecture Diagram */}
        <ArchitectureDiagram />

        {/* Key Technical Capabilities */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 10,
          }}
        >
          <div style={{ padding: '10px 12px', borderRadius: 8, background: 'rgba(11, 27, 50, 0.72)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#57D5F5' }}>Konfigurasi Sumber Independen</div>
            <div style={{ fontSize: 11.5, color: '#CBD5E1', marginTop: 3 }}>
              Peralihan antara Static JSON dan REST API dilakukan per domain tanpa mengubah komponen antarmuka.
            </div>
          </div>
          <div style={{ padding: '10px 12px', borderRadius: 8, background: 'rgba(11, 27, 50, 0.72)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#4ADE80' }}>Validasi Skema &amp; Aksesibilitas</div>
            <div style={{ fontSize: 11.5, color: '#CBD5E1', marginTop: 3 }}>
              8 JSON Schema tervalidasi, preferensi aksesibilitas pengguna, serta tata letak responsif lintas viewport.
            </div>
          </div>
          <div style={{ padding: '10px 12px', borderRadius: 8, background: 'rgba(11, 27, 50, 0.72)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#FBBF24' }}>Verifikasi Laporan M4</div>
            <div style={{ fontSize: 11.5, color: '#CBD5E1', marginTop: 3 }}>
              Tercatat Vitest 108/108 PASS, svelte-check 0 errors, dan verifikasi switching provider.
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
