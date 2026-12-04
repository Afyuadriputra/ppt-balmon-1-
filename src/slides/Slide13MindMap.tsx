import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import PrakomCompetencyMap from '../components/prakom/PrakomCompetencyMap';
import RegulationReferences from '../components/prakom/RegulationReferences';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide13MindMap({
  nav = 'Mind Map Kompetensi',
  notes = 'Mind map ini memetakan pengalaman magang ke enam kompetensi teknis resmi Pranata Komputer Ahli Pertama berdasarkan KepmenPANRB SKJ.4 Tahun 2024: IT Enterprise, Manajemen Layanan TI, Pengelolaan Data, Manajemen Risiko TI, Infrastruktur TI, serta Sistem Informasi dan Multimedia. Kompetensi manajerial dan sosial kultural dicantumkan sebagai konteks pendukung tanpa skor tanpa evaluasi mentor.',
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
        <div>
          <Reveal>
            <div className="kicker" style={{ color: 'var(--primary)' }}>
              STANDAR KOMPETENSI · KEPMENPANRB SKJ.4 TAHUN 2024
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              className="headline"
              style={{ fontSize: 'clamp(22px, 3vw, 34px)', margin: '3px 0 4px' }}
            >
              Mind Map Kompetensi <span className="accent-text">Prakom Ahli Pertama</span>
            </h2>
          </Reveal>
        </div>

        <PrakomCompetencyMap />

        <RegulationReferences compact />
      </div>
    </Slide>
  );
}
