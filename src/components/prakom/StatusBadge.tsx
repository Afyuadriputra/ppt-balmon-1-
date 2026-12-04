import type { ActivityStatus, AttributionStatus } from '../../data/prakom';

export const STATUS_LABELS: Record<ActivityStatus, string> = {
  documented: 'Terdokumentasi',
  partial: 'Parsial',
  not_evidenced: 'Belum Ada Bukti',
};

export const ATTRIBUTION_LABELS: Record<AttributionStatus, string> = {
  confirmed_personal_contribution: 'Kontribusi Pribadi Terkonfirmasi',
  project_level_evidence: 'Bukti Level Proyek',
  pending_mentor_confirmation: 'Menunggu Konfirmasi Mentor',
};

export function StatusBadge({ status }: { status: ActivityStatus }) {
  return (
    <span className={`prakom-pill prakom-pill--${status}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

export function TargetBadge() {
  return (
    <span className="prakom-pill prakom-pill--target">
      Usulan Target Belajar
    </span>
  );
}

export function AttributionBadge({ attribution }: { attribution: AttributionStatus }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 8px',
        borderRadius: 6,
        fontSize: 10.5,
        fontWeight: 500,
        color: '#CBD5E1',
        background: 'rgba(148, 163, 184, 0.14)',
        border: '1px solid rgba(148, 163, 184, 0.25)',
      }}
    >
      {ATTRIBUTION_LABELS[attribution]}
    </span>
  );
}
