import { useState } from 'react';
import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import {
  getActivitiesByIds,
  MAPPING_DISCLAIMER,
  type PrakomActivity,
} from '../data/prakom';
import PrakomActivityDetail from '../components/prakom/PrakomActivityDetail';
import { AttributionBadge, StatusBadge } from '../components/prakom/StatusBadge';

interface SlideProps {
  nav?: string;
  notes?: string;
}

const FEATURED_MAPPING_IDS = [4, 7, 9, 10, 11, 12, 13, 16, 25, 45, 46, 47, 48, 49, 50, 51, 52, 54, 57];

export default function Slide11PrakomMapping({
  nav = 'Pemetaan Prakom',
  notes = 'Slide ini memetakan pekerjaan aktual selama magang ke butir-butir kegiatan historis Pranata Komputer Ahli Pertama (PermenPANRB 32/2020 Pasal 8 ayat 2 huruf a), lengkap dengan bukti proyek, status, serta pemisahan dimensi atribusi (kontribusi proyek vs konfirmasi mentor). Klik baris atau tombol Detail untuk melihat redaksi resmi, hasil kerja historis, dan batasan bukti.',
}: SlideProps) {
  const [selected, setSelected] = useState<PrakomActivity | null>(null);
  const items = getActivitiesByIds(FEATURED_MAPPING_IDS);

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
              PEMETAAN KOMPETENSI · PERMENPANRB 32/2020 &amp; 1/2023
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              className="headline"
              style={{ fontSize: 'clamp(22px, 3.2vw, 36px)', margin: '4px 0 4px' }}
            >
              Pemetaan Pekerjaan ke <span className="accent-text">Butir Kegiatan Prakom</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ fontSize: 'clamp(12px, 1.2vw, 14.5px)', color: 'var(--fg-muted)', margin: 0 }}>
              Pekerjaan → Butir Kegiatan → Bukti → Status &amp; Atribusi (Klik detail untuk melihat redaksi resmi &amp; batasan).
            </p>
          </Reveal>
        </div>

        {/* Mapping Table / List */}
        <div
          className="slide-scroll-area"
          style={{
            maxHeight: 370,
            background: 'rgba(11, 27, 50, 0.74)',
            border: '1px solid rgba(87, 213, 245, 0.22)',
            borderRadius: 'var(--radius)',
            padding: '10px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          {items.map((act) => (
            <div
              key={act.id}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                padding: '8px 10px',
                borderRadius: 8,
                background: 'rgba(8, 24, 39, 0.82)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ minWidth: 220, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: '#57D5F5' }}>
                    #{act.id}
                  </span>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: '#F8FAFC' }}>
                    {act.displayTitle}
                  </span>
                  <span style={{ fontSize: 10.5, color: '#94A3B8' }}>({act.category})</span>
                </div>
                <div style={{ fontSize: 11, color: '#CBD5E1', marginTop: 2 }}>
                  {act.rationale}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <StatusBadge status={act.status} />
                <AttributionBadge attribution={act.attribution} />
                <button
                  type="button"
                  onClick={() => setSelected(act)}
                  style={{
                    padding: '4px 9px',
                    borderRadius: 6,
                    border: '1px solid rgba(87, 213, 245, 0.38)',
                    background: 'rgba(87, 213, 245, 0.14)',
                    color: '#57D5F5',
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Detail &amp; Bukti
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 10.5, color: '#94A3B8' }}>
          <strong>Catatan Regulasi:</strong> {MAPPING_DISCLAIMER}
        </div>
      </div>

      <PrakomActivityDetail activity={selected} onClose={() => setSelected(null)} />
    </Slide>
  );
}
