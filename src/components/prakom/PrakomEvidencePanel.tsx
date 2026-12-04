import { EVIDENCE_MAP, type EvidenceItem } from '../../data/prakom';

const EVIDENCE_TYPE_LABEL: Record<EvidenceItem['evidenceType'], string> = {
  PRESENTATION_REPORTED: 'Laporan Presentasi',
  SOURCE_INSPECTED: 'Inspeksi Source Snapshot',
  TEST_RESULT_RECORDED: 'Artefak Hasil Pengujian',
  REPORT_DOCUMENTED: 'Laporan Implementasi',
};

export default function PrakomEvidencePanel({
  evidenceIds,
}: {
  evidenceIds: string[];
}) {
  const items = evidenceIds
    .map((id) => EVIDENCE_MAP.get(id))
    .filter((item): item is EvidenceItem => Boolean(item));

  if (items.length === 0) {
    return (
      <div
        style={{
          padding: '12px 14px',
          borderRadius: 8,
          background: 'rgba(15, 36, 59, 0.65)',
          border: '1px solid rgba(148, 163, 184, 0.2)',
          fontSize: 12,
          color: 'var(--fg-muted)',
        }}
      >
        Belum tersedia bukti proyek yang memadai dalam snapshot pengetahuan saat ini.
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((ev) => (
        <div
          key={ev.id}
          style={{
            padding: '12px 14px',
            borderRadius: 8,
            background: 'rgba(8, 24, 39, 0.85)',
            border: '1px solid rgba(87, 213, 245, 0.22)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 6,
              marginBottom: 6,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 700,
                color: 'var(--primary)',
              }}
            >
              {ev.id} · {EVIDENCE_TYPE_LABEL[ev.evidenceType]}
            </span>
            <span
              style={{
                fontSize: 10.5,
                color: '#94A3B8',
              }}
            >
              {ev.verificationLabel}
              {ev.date ? ` (${ev.date})` : ''}
            </span>
          </div>

          <div style={{ fontSize: 13, fontWeight: 700, color: '#F8FAFC', marginBottom: 4 }}>
            {ev.title}
          </div>
          <p style={{ fontSize: 12, color: '#CBD5E1', margin: '0 0 6px', lineHeight: 1.5 }}>
            {ev.summary}
          </p>
          <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 6 }}>
            <strong>Cakupan:</strong> {ev.scope}
          </div>

          {ev.limitations.length > 0 && (
            <div
              style={{
                marginTop: 6,
                paddingTop: 6,
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                fontSize: 11,
                color: '#FBBF24',
              }}
            >
              <strong>Batasan Bukti:</strong>
              <ul style={{ margin: '3px 0 0', paddingLeft: 16 }}>
                {ev.limitations.map((lim, i) => (
                  <li key={i} style={{ marginBottom: 2 }}>
                    {lim}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
