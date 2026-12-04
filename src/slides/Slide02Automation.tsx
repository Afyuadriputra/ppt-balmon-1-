import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import SpectrumWorkbench from '../components/SpectrumWorkbench';
import PythonShowcase from '../components/PythonShowcase';
import PrakomActivityTags from '../components/prakom/PrakomActivityTags';
import { IconRadio } from '../components/Icons';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide02Automation({
  nav = 'Otomasi Radio',
  notes = 'Pada komponen pertama, skrip Python mengendalikan transceiver melalui FLRig XML-RPC (VFO-A, mode AM) untuk daftar 62 entri stasiun gelombang pendek dengan durasi dengar 3 detik per frekuensi. Operator memverifikasi siaran secara langsung dan hasil dicatat ke berkas CSV 11 kolom. Keterbatasan saat ini: verifikasi siaran masih manual oleh operator dan belum terdapat bukti deteksi audio otomatis penuh.',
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
                <IconRadio style={{ width: 14, height: 14 }} />
                PROYEK A · OTOMASI MONITORING SPEKTRUM RADIO (EV-RADIO-01)
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="headline"
                style={{ fontSize: 'clamp(22px, 3.2vw, 38px)', margin: '4px 0 4px' }}
              >
                Pemindaian Frekuensi <span className="accent-text">Semi-Otomatis</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ fontSize: 'clamp(12.5px, 1.25vw, 15px)', color: 'var(--fg-muted)', margin: 0 }}>
                Python + FLRig XML-RPC mengatur VFO-A &amp; mode AM untuk 62 entri stasiun gelombang pendek (3 dtk/frekuensi) → verifikasi operator → log CSV 11 kolom.
              </p>
            </Reveal>
          </div>

          <PrakomActivityTags activityIds={[46, 54, 55]} />
        </div>

        {/* Interactive Spectrum Workbench & Python Code */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
            gap: 16,
            alignItems: 'start',
          }}
        >
          <SpectrumWorkbench />
          <PythonShowcase />
        </div>

        {/* Honest Limitations Strip */}
        <div
          style={{
            padding: '7px 12px',
            borderRadius: 8,
            background: 'rgba(161, 98, 7, 0.16)',
            border: '1px solid rgba(251, 191, 36, 0.3)',
            fontSize: 11.5,
            color: '#FEF3C7',
          }}
        >
          <strong>Batasan Bukti:</strong> Verifikasi siaran masih dilakukan operator (belum deteksi audio otomatis penuh); 62 entri adalah daftar stasiun pindai, bukan klaim 62 siaran diterima maupun persentase penghematan waktu.
        </div>
      </div>
    </Slide>
  );
}
