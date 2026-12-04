import { useMemo, useState } from 'react';
import {
  ACTIVITY_CATEGORIES,
  getPrakomSummary,
  PRAKOM_ACTIVITIES,
  type ActivityCategory,
  type ActivityStatus,
  type PrakomActivity,
} from '../../data/prakom';
import PrakomActivityDetail from './PrakomActivityDetail';
import { StatusBadge } from './StatusBadge';

interface PrakomChecklistProps {
  customTargets?: Set<number>;
  onToggleTarget?: (id: number) => void;
}

export default function PrakomChecklist({
  customTargets,
  onToggleTarget,
}: PrakomChecklistProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ActivityCategory | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<ActivityStatus | 'ALL'>('ALL');
  const [onlyTarget, setOnlyTarget] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<PrakomActivity | null>(null);

  const [localTargets, setLocalTargets] = useState<Set<number>>(
    () => new Set(PRAKOM_ACTIVITIES.filter((a) => a.learningTarget).map((a) => a.id))
  );

  const activeTargets = customTargets ?? localTargets;

  const handleToggleTarget = (id: number) => {
    if (onToggleTarget) {
      onToggleTarget(id);
      return;
    }
    setLocalTargets((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase().replace(/^#/, '');
    return PRAKOM_ACTIVITIES.filter((item) => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      if (onlyTarget && !activeTargets.has(item.id)) return false;
      if (!q) return true;
      return (
        String(item.id) === q ||
        item.officialTitle.toLowerCase().includes(q) ||
        item.displayTitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [search, categoryFilter, statusFilter, onlyTarget, activeTargets]);

  const summary = useMemo(
    () => getPrakomSummary(PRAKOM_ACTIVITIES, activeTargets),
    [activeTargets]
  );

  const hasFilter =
    search.trim() !== '' ||
    categoryFilter !== 'ALL' ||
    statusFilter !== 'ALL' ||
    onlyTarget;

  const resetFilters = () => {
    setSearch('');
    setCategoryFilter('ALL');
    setStatusFilter('ALL');
    setOnlyTarget(false);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        background: 'rgba(11, 27, 50, 0.72)',
        border: '1px solid rgba(87, 213, 245, 0.22)',
        borderRadius: 'var(--radius)',
        padding: '12px 14px',
      }}
    >
      {/* Controls */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 8,
          alignItems: 'center',
        }}
      >
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nomor (#45) atau kata kunci..."
          aria-label="Cari nomor butir atau kata kunci"
          style={{
            padding: '7px 10px',
            borderRadius: 6,
            border: '1px solid rgba(148, 163, 184, 0.3)',
            background: 'rgba(8, 24, 39, 0.9)',
            color: '#F8FAFC',
            fontSize: 12,
          }}
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as ActivityCategory | 'ALL')}
          aria-label="Filter kategori butir"
          style={{
            padding: '7px 10px',
            borderRadius: 6,
            border: '1px solid rgba(148, 163, 184, 0.3)',
            background: 'rgba(8, 24, 39, 0.9)',
            color: '#F8FAFC',
            fontSize: 12,
          }}
        >
          <option value="ALL">Semua Kategori (7)</option>
          {ACTIVITY_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as ActivityStatus | 'ALL')}
          aria-label="Filter status bukti"
          style={{
            padding: '7px 10px',
            borderRadius: 6,
            border: '1px solid rgba(148, 163, 184, 0.3)',
            background: 'rgba(8, 24, 39, 0.9)',
            color: '#F8FAFC',
            fontSize: 12,
          }}
        >
          <option value="ALL">Semua Status ({summary.total})</option>
          <option value="documented">Terdokumentasi ({summary.documented})</option>
          <option value="partial">Parsial ({summary.partial})</option>
          <option value="not_evidenced">Belum Ada Bukti ({summary.notEvidenced})</option>
        </select>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11.5,
              color: '#38BDF8',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            <input
              type="checkbox"
              checked={onlyTarget}
              onChange={(e) => setOnlyTarget(e.target.checked)}
            />
            Target Belajar ({summary.learningTargets})
          </label>

          {hasFilter && (
            <button
              type="button"
              onClick={resetFilters}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: '1px solid rgba(248, 113, 113, 0.4)',
                background: 'rgba(239, 68, 68, 0.14)',
                color: '#FCA5A5',
                fontSize: 11,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Reset Filter
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div style={{ fontSize: 11, color: '#94A3B8' }}>
        Menampilkan <strong>{filtered.length}</strong> dari {summary.total} butir kegiatan.
        Checkbox hanya menandai rencana target belajar pribadi (tidak mengubah status audit bukti).
      </div>

      {/* Scrollable Checklist */}
      <div
        className="slide-scroll-area"
        style={{
          maxHeight: 270,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          paddingRight: 4,
        }}
      >
        {filtered.length === 0 ? (
          <div
            style={{
              padding: '24px 16px',
              textAlign: 'center',
              background: 'rgba(8, 24, 39, 0.65)',
              borderRadius: 8,
              border: '1px dashed rgba(148, 163, 184, 0.3)',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, color: '#F8FAFC', marginBottom: 4 }}>
              Tidak ada butir kegiatan yang cocok dengan filter
            </div>
            <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 10 }}>
              Coba ubah kata kunci pencarian atau reset filter untuk melihat seluruh 64 butir.
            </div>
            <button
              type="button"
              onClick={resetFilters}
              style={{
                padding: '6px 12px',
                borderRadius: 6,
                border: '1px solid rgba(87, 213, 245, 0.4)',
                background: 'rgba(87, 213, 245, 0.16)',
                color: '#57D5F5',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Tampilkan Semua 64 Butir
            </button>
          </div>
        ) : (
          filtered.map((item) => {
            const isTarget = activeTargets.has(item.id);
            return (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '8px 10px',
                  borderRadius: 8,
                  background: 'rgba(8, 24, 39, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, minWidth: 0, flex: 1 }}>
                  <input
                    type="checkbox"
                    checked={isTarget}
                    onChange={() => handleToggleTarget(item.id)}
                    aria-label={`Tandai butir #${item.id} sebagai target pembelajaran`}
                    title="Tandai sebagai usulan target belajar"
                    style={{ marginTop: 3, cursor: 'pointer' }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 11,
                          fontWeight: 700,
                          color: 'var(--primary)',
                        }}
                      >
                        #{item.id}
                      </span>
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: '#F8FAFC' }}>
                        {item.displayTitle}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>
                      {item.category} · {item.officialTitle}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <StatusBadge status={item.status} />
                  <button
                    type="button"
                    onClick={() => setSelectedActivity(item)}
                    style={{
                      padding: '4px 9px',
                      borderRadius: 6,
                      border: '1px solid rgba(87, 213, 245, 0.35)',
                      background: 'rgba(87, 213, 245, 0.12)',
                      color: '#57D5F5',
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Detail
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <PrakomActivityDetail
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
      />
    </div>
  );
}
