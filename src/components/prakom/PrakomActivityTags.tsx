import { useState } from 'react';
import { getActivitiesByIds, type PrakomActivity } from '../../data/prakom';
import PrakomActivityDetail from './PrakomActivityDetail';

interface PrakomActivityTagsProps {
  activityIds: number[];
  label?: string;
}

export default function PrakomActivityTags({
  activityIds,
  label = 'Relevansi Prakom',
}: PrakomActivityTagsProps) {
  const [selected, setSelected] = useState<PrakomActivity | null>(null);
  const activities = getActivitiesByIds(activityIds);

  if (activities.length === 0) return null;

  return (
    <>
      <div
        style={{
          display: 'inline-flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 6,
          padding: '5px 10px',
          borderRadius: 8,
          background: 'rgba(11, 27, 50, 0.75)',
          border: '1px solid rgba(87, 213, 245, 0.25)',
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: '#94A3B8',
            marginRight: 2,
          }}
        >
          {label}:
        </span>
        {activities.map((act) => {
          const isDoc = act.status === 'documented';
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => setSelected(act)}
              title={`${act.displayTitle} — Klik untuk detail & bukti`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '2px 8px',
                borderRadius: 6,
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 600,
                cursor: 'pointer',
                color: isDoc ? '#4ADE80' : '#FBBF24',
                background: isDoc
                  ? 'rgba(21, 128, 61, 0.22)'
                  : 'rgba(161, 98, 7, 0.22)',
                border: isDoc
                  ? '1px solid rgba(74, 222, 128, 0.4)'
                  : '1px solid rgba(251, 191, 36, 0.4)',
              }}
            >
              #{act.id}
            </button>
          );
        })}
      </div>

      <PrakomActivityDetail
        activity={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
