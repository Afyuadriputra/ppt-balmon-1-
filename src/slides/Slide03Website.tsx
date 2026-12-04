import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import ResponsiveProductShowcase from '../components/ResponsiveProductShowcase';
import PrakomActivityTags from '../components/prakom/PrakomActivityTags';
import { IconGlobe } from '../components/Icons';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide03Website({
  nav = 'Portal Publik',
  notes = 'Proyek B adalah portal website publik Balmon Pekanbaru berbasis SvelteKit 2.63.0, Svelte 5.56.1, dan Tailwind CSS 4.3.0. Tampilan desktop dan mobile pada slide ini adalah tangkapan layar aktual dari demo yang telah berjalan. Portal ini mencakup 11 rute publik berdasarkan inventaris laporan, 8 domain bisnis, 22 berkas canonical JSON, serta komponen peta Riau D3-Geo.',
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
          gap: 10,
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
                <IconGlobe style={{ width: 14, height: 14 }} />
                PROYEK B · PORTAL WEBSITE PUBLIK BALMON (EV-FE-01)
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="headline"
                style={{ fontSize: 'clamp(22px, 3.2vw, 38px)', margin: '4px 0 4px' }}
              >
                Portal Informasi &amp; Layanan <span className="accent-text">Responsif</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ fontSize: 'clamp(12.5px, 1.25vw, 15px)', color: 'var(--fg-muted)', margin: 0 }}>
                11 rute publik, 7 seksi beranda, 8 domain data, dan visualisasi peta Riau D3-Geo (status demo — belum diklaim sebagai portal produksi resmi instansi).
              </p>
            </Reveal>
          </div>

          <PrakomActivityTags activityIds={[45, 46, 57]} />
        </div>

        <ResponsiveProductShowcase />
      </div>
    </Slide>
  );
}
