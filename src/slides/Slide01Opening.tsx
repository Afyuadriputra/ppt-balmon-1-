import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import RadioWaveform from '../components/RadioWaveform';
import { asset } from '../utils/asset';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide01Opening({
  nav = 'Pembuka',
  notes = 'Selamat pagi/siang Bapak/Ibu pimpinan, mentor, dan rekan Pranata Komputer Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru. Presentasi ini memaparkan Laporan Kinerja Pengembangan Teknologi Informasi selama masa magang sekaligus pemetaan pengalaman kerja terhadap kompetensi Jabatan Fungsional Pranata Komputer Ahli Pertama.',
}: SlideProps) {
  const logoKomdigi = asset('/assets/balmon/logo-komdigi.svg');
  const bgHero = asset('/assets/balmon/backgrounds/hero.jpg');

  return (
    <Slide full nav={nav} notes={notes}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${bgHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.16,
        }}
        aria-hidden="true"
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(125deg, rgba(8, 24, 39, 0.96) 0%, rgba(16, 39, 68, 0.88) 55%, rgba(8, 24, 39, 0.95) 100%)',
        }}
        aria-hidden="true"
      />

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          padding: 'var(--gutter-y) var(--gutter)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minHeight: '100%',
          gap: 18,
        }}
      >
        {/* Institutional Header */}
        <Reveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <img
              src={logoKomdigi}
              alt="Logo Kementerian Komunikasi dan Digital Republik Indonesia"
              style={{ height: 44, width: 'auto' }}
            />
            <div style={{ borderLeft: '1px solid rgba(87, 213, 245, 0.35)', paddingLeft: 14 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: 'var(--primary)',
                  textTransform: 'uppercase',
                }}
              >
                Kementerian Komunikasi dan Digital RI
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: '#E2E8F0' }}>
                Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru
              </div>
            </div>
          </div>
        </Reveal>

        {/* Main Title */}
        <Reveal delay={0.08}>
          <h1
            className="headline"
            style={{
              fontSize: 'clamp(30px, 4.6vw, 56px)',
              fontWeight: 700,
              lineHeight: 1.12,
              margin: '6px 0 0',
              maxWidth: 920,
              color: '#F8FAFC',
            }}
          >
            Laporan Kinerja Pengembangan{' '}
            <span className="accent-text">Teknologi Informasi</span>
          </h1>
        </Reveal>

        {/* Subtitle */}
        <Reveal delay={0.14}>
          <p
            style={{
              fontSize: 'clamp(15px, 1.8vw, 21px)',
              color: '#CBD5E1',
              margin: 0,
              maxWidth: 780,
              lineHeight: 1.45,
            }}
          >
            Pemetaan Pengalaman Magang terhadap Kompetensi Pranata Komputer Ahli Pertama
          </p>
        </Reveal>

        {/* Subtle Spectrum Motif */}
        <Reveal delay={0.2}>
          <div style={{ maxWidth: 460, opacity: 0.75 }}>
            <RadioWaveform />
          </div>
        </Reveal>

        {/* Editorial Metadata Footer (Strict Factuality — no invented dates) */}
        <Reveal delay={0.24}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: 12,
              paddingTop: 14,
              borderTop: '1px solid rgba(87, 213, 245, 0.2)',
              maxWidth: 880,
            }}
          >
            <div>
              <div style={{ fontSize: 10.5, color: '#94A3B8', textTransform: 'uppercase', fontWeight: 700 }}>
                Peserta Magang
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: '#F8FAFC', marginTop: 2 }}>
                Afyuadriputra
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10.5, color: '#94A3B8', textTransform: 'uppercase', fontWeight: 700 }}>
                Snapshot Proyek
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: '#F8FAFC', marginTop: 2 }}>
                Batch 2 · Snapshot 25 Nov 2026
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10.5, color: '#94A3B8', textTransform: 'uppercase', fontWeight: 700 }}>
                Acuan Kompetensi
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: '#F8FAFC', marginTop: 2 }}>
                PermenPANRB 32/2020 · 1/2023 · SKJ.4/2024
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Slide>
  );
}
