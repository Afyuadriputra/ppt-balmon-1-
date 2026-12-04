import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import PrakomLearningRoadmap from '../components/prakom/PrakomLearningRoadmap';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide14LearningTargets({
  nav = 'Target Pembelajaran',
  notes = 'Berdasarkan hasil gap analysis, slide ini merumuskan tiga kelompok target pengembangan kompetensi sebagai usulan pembelajaran terarah: Prioritas 1 pada Tata Kelola Data & Kesiapan Operasional (BI, backup/restore, retensi, klasifikasi, audit TI), Prioritas 2 pada Eksposur Layanan & Infrastruktur TI, serta Prioritas 3 pada GIS & Pemantauan Spektrum Cerdas. Seluruh target memerlukan izin dan pendampingan mentor.',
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
        <div>
          <Reveal>
            <div className="kicker" style={{ color: '#38BDF8' }}>
              USULAN PEMBELAJARAN PASCA-EVALUASI GAP
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              className="headline"
              style={{ fontSize: 'clamp(22px, 3.2vw, 36px)', margin: '4px 0 4px' }}
            >
              Roadmap Target <span className="accent-text">Pengembangan Kompetensi</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ fontSize: 'clamp(12px, 1.25vw, 14.5px)', color: 'var(--fg-muted)', margin: 0 }}>
              Seluruh target di bawah berstatus usulan pembelajaran yang membutuhkan validasi, izin akses, dan pendampingan mentor Balmon.
            </p>
          </Reveal>
        </div>

        <PrakomLearningRoadmap />
      </div>
    </Slide>
  );
}
