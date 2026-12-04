import { useState } from 'react';
import {
  getActivitiesByIds,
  PRAKOM_COMPETENCIES,
  type PrakomCompetency,
} from '../../data/prakom';

export default function PrakomCompetencyMap() {
  const [selected, setSelected] = useState<PrakomCompetency>(PRAKOM_COMPETENCIES[2]); // Pengelolaan Data default
  const relatedActivities = getActivitiesByIds(selected.relatedActivityIds);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: 16,
        alignItems: 'start',
        width: '100%',
      }}
    >
      {/* Left: Interactive Center-Branch Mind Map */}
      <div
        style={{
          background: 'rgba(11, 27, 50, 0.72)',
          border: '1px solid rgba(87, 213, 245, 0.25)',
          borderRadius: 'var(--radius)',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* Central Node */}
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 10,
            background: 'linear-gradient(135deg, rgba(37, 99, 166, 0.45), rgba(16, 39, 68, 0.9))',
            border: '1px solid rgba(87, 213, 245, 0.45)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 10.5, fontWeight: 700, color: '#57D5F5', letterSpacing: '0.08em' }}>
            STANDAR KOMPETENSI KEPMENPANRB SKJ.4/2024
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#F8FAFC', marginTop: 2 }}>
            Pranata Komputer Ahli Pertama
          </div>
          <div style={{ fontSize: 11, color: '#CBD5E1', marginTop: 2 }}>
            6 Kompetensi Teknis Inti (Pilih cabang untuk melihat pemetaan & gap)
          </div>
        </div>

        {/* 6 Branch Nodes (Keyboard Accessible Grid/Tree) */}
        <div
          role="list"
          aria-label="Cabang kompetensi Pranata Komputer Ahli Pertama"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 8,
          }}
        >
          {PRAKOM_COMPETENCIES.map((comp) => {
            const isActive = comp.id === selected.id;
            return (
              <button
                key={comp.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelected(comp)}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: 8,
                  cursor: 'pointer',
                  background: isActive
                    ? 'rgba(87, 213, 245, 0.16)'
                    : 'rgba(8, 24, 39, 0.8)',
                  border: isActive
                    ? '1.5px solid #57D5F5'
                    : '1px solid rgba(148, 163, 184, 0.22)',
                  color: '#F8FAFC',
                  transition: 'background 0.2s, border-color 0.2s',
                }}
              >
                <div style={{ fontSize: 10, color: '#57D5F5', fontWeight: 700 }}>
                  {comp.id}
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 700, marginTop: 2 }}>
                  {comp.name}
                </div>
                <div style={{ fontSize: 10.5, color: '#94A3B8', marginTop: 3 }}>
                  {comp.relatedActivityIds.length} butir terkait
                </div>
              </button>
            );
          })}
        </div>

        {/* Supporting Note for Managerial & Social-Cultural */}
        <div
          style={{
            fontSize: 11,
            color: '#94A3B8',
            padding: '8px 10px',
            borderRadius: 6,
            background: 'rgba(8, 24, 39, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          Kompetensi Manajerial & Sosial Kultural tetap menjadi bagian pendukung pada SKJ.4/2024, namun tidak diberi skor tanpa evaluasi resmi mentor/instansi.
        </div>
      </div>

      {/* Right: Competency Detail Inspector */}
      <div
        aria-live="polite"
        style={{
          background: 'rgba(11, 27, 50, 0.78)',
          border: '1px solid rgba(87, 213, 245, 0.28)',
          borderRadius: 'var(--radius)',
          padding: '16px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: '#57D5F5' }}>
            {selected.officialLevel}
          </div>
          <h3 style={{ margin: '2px 0 4px', fontSize: 18, color: '#F8FAFC' }}>
            {selected.name}
          </h3>
          <p style={{ margin: 0, fontSize: 12.5, color: '#CBD5E1', lineHeight: 1.5 }}>
            {selected.summary}
          </p>
        </div>

        <div
          style={{
            padding: '9px 11px',
            borderRadius: 8,
            background: 'rgba(21, 128, 61, 0.16)',
            border: '1px solid rgba(74, 222, 128, 0.3)',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: '#4ADE80', marginBottom: 2 }}>
            Pengalaman Terdokumentasi
          </div>
          <div style={{ fontSize: 12, color: '#E2E8F0', lineHeight: 1.45 }}>
            {selected.relevantExperience}
          </div>
        </div>

        <div
          style={{
            padding: '9px 11px',
            borderRadius: 8,
            background: 'rgba(161, 98, 7, 0.16)',
            border: '1px solid rgba(251, 191, 36, 0.3)',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: '#FBBF24', marginBottom: 2 }}>
            Gap Pengalaman
          </div>
          <div style={{ fontSize: 12, color: '#FEF3C7', lineHeight: 1.45 }}>
            {selected.gap}
          </div>
        </div>

        <div
          style={{
            padding: '9px 11px',
            borderRadius: 8,
            background: 'rgba(37, 99, 166, 0.22)',
            border: '1px solid rgba(56, 189, 248, 0.35)',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: '#38BDF8', marginBottom: 2 }}>
            Usulan Target Pembelajaran
          </div>
          <div style={{ fontSize: 12, color: '#E0F2FE', lineHeight: 1.45 }}>
            {selected.learningTarget}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', marginBottom: 5 }}>
            Butir Kegiatan Terkait:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {relatedActivities.map((act) => (
              <span
                key={act.id}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  padding: '2px 7px',
                  borderRadius: 5,
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  color: '#E2E8F0',
                }}
              >
                #{act.id} {act.displayTitle}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
