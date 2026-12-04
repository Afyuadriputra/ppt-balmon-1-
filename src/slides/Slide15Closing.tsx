import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import { getPrakomSummary, MAPPING_DISCLAIMER } from '../data/prakom';
import { asset } from '../utils/asset';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide15Closing({
  nav = 'Penutup',
  notes = 'Sebagai penutup, presentasi ini merangkum capaian nyata pengembangan teknologi informasi di Balmon Pekanbaru mulai dari otomasi radio Python, portal publik SvelteKit, backend Rust Axum, PostgreSQL, Admin CMS, hingga pengujian fungsional 167/167 checks. Pemetaan terhadap 64 butir Prakom Ahli Pertama dan SKJ.4/2024 menjadi landasan evaluasi diri serta target pembelajaran lanjutan bersama mentor. Terima kasih.',
}: SlideProps) {
  const logoKomdigi = asset('/assets/balmon/logo-komdigi.svg');
  const summary = getPrakomSummary();

  return (
    <Slide center full nav={nav} notes={notes}>
      <div
        className="container"
        style={{
          padding: 'var(--gutter-y) var(--gutter)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          justifyContent: 'center',
          minHeight: '100%',
          gap: 16,
        }}
      >
        <Reveal>
          <img
            src={logoKomdigi}
            alt="Logo Kementerian Komunikasi dan Digital RI"
            style={{ height: 42, width: 'auto' }}
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="kicker" style={{ color: 'var(--primary)', letterSpacing: '0.12em' }}>
            RINGKASAN EKSEKUTIF &amp; PENUTUP
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <h2
            className="headline"
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 700,
              margin: 0,
              maxWidth: 860,
            }}
          >
            Terima Kasih
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 10,
              width: '100%',
              maxWidth: 940,
              textAlign: 'left',
            }}
          >
            <div style={{ padding: '12px 14px', borderRadius: 10, background: 'rgba(11, 27, 50, 0.78)', border: '1px solid rgba(87, 213, 245, 0.25)' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: '#57D5F5' }}>OUTPUT &amp; KUALITAS</div>
              <div style={{ fontSize: 12, color: '#E2E8F0', marginTop: 4, lineHeight: 1.45 }}>
                Otomasi Python FLRig, Portal SvelteKit, Backend Rust Axum, PostgreSQL, Admin CMS (28 layar), &amp; 167/167 backend checks PASS.
              </div>
            </div>

            <div style={{ padding: '12px 14px', borderRadius: 10, background: 'rgba(11, 27, 50, 0.78)', border: '1px solid rgba(74, 222, 128, 0.28)' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: '#4ADE80' }}>PEMETAAN PRAKOM ({summary.total} BUTIR)</div>
              <div style={{ fontSize: 12, color: '#E2E8F0', marginTop: 4, lineHeight: 1.45 }}>
                {summary.documented} Terdokumentasi · {summary.partial} Parsial · {summary.notEvidenced} Belum Ada Bukti · {summary.learningTargets} Usulan Target Belajar.
              </div>
            </div>

            <div style={{ padding: '12px 14px', borderRadius: 10, background: 'rgba(11, 27, 50, 0.78)', border: '1px solid rgba(56, 189, 248, 0.28)' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: '#38BDF8' }}>TINDAK LANJUT</div>
              <div style={{ fontSize: 12, color: '#E2E8F0', marginTop: 4, lineHeight: 1.45 }}>
                Validasi mentor atas kontribusi pribadi, tata kelola data (BI, retensi, backup/restore, audit TI), serta eksposur infrastruktur.
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.22}>
          <div style={{ fontSize: 11, color: '#94A3B8', maxWidth: 820, lineHeight: 1.45 }}>
            Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru · {MAPPING_DISCLAIMER}
          </div>
        </Reveal>
      </div>
    </Slide>
  );
}
