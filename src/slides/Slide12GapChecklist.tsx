import { useMemo, useState } from 'react';
import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import { getPrakomSummary, PRAKOM_ACTIVITIES } from '../data/prakom';
import PrakomGapChart from '../components/prakom/PrakomGapChart';
import PrakomChecklist from '../components/prakom/PrakomChecklist';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide12GapChecklist({
  nav = 'Gap & Checklist 64',
  notes = 'Slide ini menyajikan analisis gap dan checklist interaktif seluruh 64 butir kegiatan historis Pranata Komputer Ahli Pertama. Seluruh statistik dihitung otomatis dari dataset tunggal: 17 terdokumentasi, 16 parsial, dan 31 belum ada bukti (17 + 16 + 31 = 64). Checkbox pada daftar hanya menandai target pembelajaran pribadi tanpa mengubah status audit bukti.',
}: SlideProps) {
  const [customTargets, setCustomTargets] = useState<Set<number>>(
    () => new Set(PRAKOM_ACTIVITIES.filter((a) => a.learningTarget).map((a) => a.id))
  );

  const toggleTarget = (id: number) => {
    setCustomTargets((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const summary = useMemo(
    () => getPrakomSummary(PRAKOM_ACTIVITIES, customTargets),
    [customTargets]
  );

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
              <div className="kicker" style={{ color: 'var(--primary)' }}>
                GAP ANALYSIS &amp; INVENTARIS 64 BUTIR HISTORIS
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="headline"
                style={{ fontSize: 'clamp(21px, 3vw, 34px)', margin: '3px 0 2px' }}
              >
                Distribusi Gap &amp; <span className="accent-text">Checklist Interaktif</span>
              </h2>
            </Reveal>
          </div>

          {/* Derived KPI Summary Strip */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[
              { label: 'Total', val: summary.total, color: '#F8FAFC' },
              { label: 'Terdokumentasi', val: summary.documented, color: '#4ADE80' },
              { label: 'Parsial', val: summary.partial, color: '#FBBF24' },
              { label: 'Belum Ada Bukti', val: summary.notEvidenced, color: '#CBD5E1' },
              { label: 'Target Belajar', val: summary.learningTargets, color: '#38BDF8' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  padding: '4px 10px',
                  borderRadius: 8,
                  background: 'rgba(11, 27, 50, 0.82)',
                  border: '1px solid rgba(87, 213, 245, 0.22)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 15, fontWeight: 700, color: stat.color, fontVariantNumeric: 'tabular-nums' }}>
                  {stat.val}
                </div>
                <div style={{ fontSize: 10, color: '#94A3B8' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 12,
            alignItems: 'start',
          }}
        >
          <PrakomGapChart summary={summary} />
          <PrakomChecklist customTargets={customTargets} onToggleTarget={toggleTarget} />
        </div>
      </div>
    </Slide>
  );
}
