import { useEffect, useRef } from 'react';
import type { PrakomActivity } from '../../data/prakom';
import { MAPPING_DISCLAIMER } from '../../data/prakom';
import PrakomEvidencePanel from './PrakomEvidencePanel';
import { AttributionBadge, StatusBadge, TargetBadge } from './StatusBadge';

interface PrakomActivityDetailProps {
  activity: PrakomActivity | null;
  onClose: () => void;
}

export default function PrakomActivityDetail({
  activity,
  onClose,
}: PrakomActivityDetailProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!activity) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      previousFocusRef.current?.focus?.();
    };
  }, [activity, onClose]);

  if (!activity) return null;

  return (
    <div
      className="prakom-modal-scrim"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        className="prakom-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="prakom-modal-title"
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 12,
            marginBottom: 12,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--primary)',
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              BUTIR #{activity.id} · {activity.category.toUpperCase()}
            </div>
            <h3
              id="prakom-modal-title"
              style={{
                margin: 0,
                fontSize: 18,
                fontWeight: 700,
                color: '#F8FAFC',
                lineHeight: 1.3,
              }}
            >
              {activity.displayTitle}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup detail butir kegiatan"
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#F8FAFC',
              borderRadius: 6,
              padding: '6px 10px',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            Tutup (Esc)
          </button>
        </div>

        {/* Status & Attribution Row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
          <StatusBadge status={activity.status} />
          <AttributionBadge attribution={activity.attribution} />
          {activity.learningTarget && <TargetBadge />}
        </div>

        {/* Official Regulatory Wording */}
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 8,
            background: 'rgba(15, 54, 94, 0.4)',
            border: '1px solid rgba(87, 213, 245, 0.16)',
            marginBottom: 12,
          }}
        >
          <div style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 700, marginBottom: 3 }}>
            Redaksi Resmi ({activity.articleReference})
          </div>
          <div style={{ fontSize: 13, color: '#F8FAFC', lineHeight: 1.45 }}>
            “{activity.officialTitle}”
          </div>
          <div style={{ fontSize: 11.5, color: '#94A3B8', marginTop: 4 }}>
            <strong>Hasil Kerja Historis:</strong> {activity.expectedOutput}
          </div>
        </div>

        {/* Rationale & Gap */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#CBD5E1', marginBottom: 2 }}>
              Dasar Pemetaan (Rationale)
            </div>
            <p style={{ margin: 0, fontSize: 12.5, color: '#E2E8F0', lineHeight: 1.5 }}>
              {activity.rationale}
            </p>
          </div>

          {activity.gap && (
            <div
              style={{
                padding: '8px 10px',
                borderRadius: 6,
                background: 'rgba(161, 98, 7, 0.18)',
                border: '1px solid rgba(251, 191, 36, 0.3)',
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, color: '#FBBF24', marginBottom: 2 }}>
                Gap / Keterbatasan Bukti
              </div>
              <div style={{ fontSize: 12, color: '#FEF3C7', lineHeight: 1.45 }}>
                {activity.gap}
              </div>
            </div>
          )}

          {activity.learningTarget && activity.expectedLearningOutput && (
            <div
              style={{
                padding: '8px 10px',
                borderRadius: 6,
                background: 'rgba(37, 99, 166, 0.22)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, color: '#38BDF8', marginBottom: 2 }}>
                Usulan Target Pembelajaran ({activity.priority?.toUpperCase() || 'MEDIUM'})
              </div>
              <div style={{ fontSize: 12, color: '#E0F2FE', lineHeight: 1.45 }}>
                {activity.expectedLearningOutput}
                {activity.requiresMentorApproval ? ' (Memerlukan persetujuan & pendampingan mentor)' : ''}
              </div>
            </div>
          )}
        </div>

        {/* Evidence Panel */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#CBD5E1', marginBottom: 6 }}>
            Bukti Proyek Terkait (Public-Safe Summary)
          </div>
          <PrakomEvidencePanel evidenceIds={activity.evidenceIds} />
        </div>

        <div
          style={{
            fontSize: 10.5,
            color: '#64748B',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: 8,
            lineHeight: 1.4,
          }}
        >
          {MAPPING_DISCLAIMER}
        </div>
      </div>
    </div>
  );
}
