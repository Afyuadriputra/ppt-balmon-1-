import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import TestingSummary from '../components/TestingSummary';
import PrakomActivityTags from '../components/prakom/PrakomActivityTags';
import { IconCheckCircle } from '../components/Icons';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide09TestingPerf({
  nav = 'Testing & Benchmark',
  notes = 'Slide ini merangkum bukti pengujian fungsional dan benchmark performa dari paket bukti. Pada 19 November 2026 tercatat 167/167 backend functional checks lulus dalam 15,7 detik di 13 kelompok uji A-M. Admin CMS mencatat 27/27 unit tests dan 11/11 full-stack E2E PASS, sedangkan frontend mencatat 108/108 Vitest PASS pada laporan M4. Benchmark performa (6,9 ms cold-cache, 0,7 ms warm-cache p95, 1.777 req/s) merupakan hasil lingkungan pengujian, bukan produksi.',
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
                  color: '#4ADE80',
                }}
              >
                <IconCheckCircle style={{ width: 14, height: 14 }} />
                PROYEK G &amp; H · PENGUJIAN &amp; BENCHMARK (EV-TEST-BE-01 · EV-PERF-01)
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="headline"
                style={{ fontSize: 'clamp(22px, 3.2vw, 38px)', margin: '4px 0 4px' }}
              >
                Verifikasi Fungsional &amp; <span className="accent-text">Benchmark Uji</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ fontSize: 'clamp(12.5px, 1.25vw, 15px)', color: 'var(--fg-muted)', margin: 0 }}>
                Hasil suite pengujian dipisahkan sesuai cakupan masing-masing tanpa penggabungan angka lintas-snapshot.
              </p>
            </Reveal>
          </div>

          <PrakomActivityTags activityIds={[10, 13, 48, 49, 50]} />
        </div>

        <TestingSummary />
      </div>
    </Slide>
  );
}
