import { MAPPING_DISCLAIMER, REGULATIONS } from '../../data/prakom';

export default function RegulationReferences({ compact = false }: { compact?: boolean }) {
  return (
    <div
      style={{
        background: 'rgba(8, 24, 39, 0.75)',
        border: '1px solid rgba(148, 163, 184, 0.22)',
        borderRadius: 8,
        padding: compact ? '8px 12px' : '12px 14px',
        fontSize: 11,
        color: '#94A3B8',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: compact ? 4 : 6 }}>
        <strong style={{ color: '#CBD5E1' }}>Rujukan Regulasi:</strong>
        {REGULATIONS.map((reg) => (
          <a
            key={reg.id}
            href={reg.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#57D5F5', textDecoration: 'underline' }}
          >
            {reg.shortTitle}
          </a>
        ))}
      </div>
      <div style={{ fontSize: 10.5, color: '#94A3B8', lineHeight: 1.4 }}>
        <strong>Disclaimer:</strong> {MAPPING_DISCLAIMER}
      </div>
    </div>
  );
}
