import { getPrakomSummary, type PrakomSummary } from '../../data/prakom';

interface PrakomGapChartProps {
  summary?: PrakomSummary;
}

export default function PrakomGapChart({
  summary = getPrakomSummary(),
}: PrakomGapChartProps) {
  return (
    <div
      style={{
        background: 'rgba(11, 27, 50, 0.72)',
        border: '1px solid rgba(87, 213, 245, 0.22)',
        borderRadius: 'var(--radius)',
        padding: '14px 16px',
      }}
      aria-label="Grafik distribusi gap 64 butir kegiatan Pranata Komputer Ahli Pertama"
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 8,
          marginBottom: 12,
        }}
      >
        <div style={{ fontSize: 12.5, fontWeight: 700, color: '#F8FAFC' }}>
          Distribusi {summary.total} Butir Historis per Kelompok
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 11 }}>
          <span style={{ color: '#4ADE80' }}>● Terdokumentasi ({summary.documented})</span>
          <span style={{ color: '#FBBF24' }}>● Parsial ({summary.partial})</span>
          <span style={{ color: '#CBD5E1' }}>● Belum Ada Bukti ({summary.notEvidenced})</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {summary.byCategory.map((row) => {
          const docPct = (row.documented / row.total) * 100;
          const partPct = (row.partial / row.total) * 100;
          const nonePct = (row.notEvidenced / row.total) * 100;

          return (
            <div key={row.category} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  fontSize: 11.5,
                }}
              >
                <span style={{ color: '#E2E8F0', fontWeight: 600 }}>{row.category}</span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: '#94A3B8',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {row.documented}D · {row.partial}P · {row.notEvidenced}N ({row.total})
                </span>
              </div>

              <div
                role="img"
                aria-label={`${row.category}: ${row.documented} terdokumentasi, ${row.partial} parsial, ${row.notEvidenced} belum ada bukti dari total ${row.total} butir`}
                style={{
                  display: 'flex',
                  height: 9,
                  borderRadius: 5,
                  overflow: 'hidden',
                  background: 'rgba(255, 255, 255, 0.06)',
                }}
              >
                {docPct > 0 && (
                  <div
                    style={{
                      width: `${docPct}%`,
                      background: '#22C55E',
                    }}
                  />
                )}
                {partPct > 0 && (
                  <div
                    style={{
                      width: `${partPct}%`,
                      background: '#F59E0B',
                    }}
                  />
                )}
                {nonePct > 0 && (
                  <div
                    style={{
                      width: `${nonePct}%`,
                      background: '#475569',
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
