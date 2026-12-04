import { useState } from 'react';

interface TestGroup {
  group: string;
  name: string;
  passed: number;
  total: number;
}

const TEST_GROUPS: TestGroup[] = [
  { group: 'A', name: 'Public API', passed: 41, total: 41 },
  { group: 'B', name: 'Canonical Data Parity', passed: 22, total: 22 },
  { group: 'C', name: 'Auth, Session & CSRF', passed: 12, total: 12 },
  { group: 'D', name: 'RBAC Authorization', passed: 14, total: 14 },
  { group: 'E', name: 'CMS Publishing Workflow', passed: 12, total: 12 },
  { group: 'F', name: 'Admin CRUD', passed: 19, total: 19 },
  { group: 'G', name: 'Moka Cache Consistency', passed: 4, total: 4 },
  { group: 'H', name: 'Media Management', passed: 7, total: 7 },
  { group: 'I', name: 'Audit Log & Transactions', passed: 3, total: 3 },
  { group: 'J', name: 'Negative Security Testing', passed: 9, total: 9 },
  { group: 'K', name: 'Performance & Concurrency', passed: 3, total: 3 },
  { group: 'L', name: 'Failure Recovery & Probes', passed: 6, total: 6 },
  { group: 'M', name: 'Admin Feature Gap Closure', passed: 15, total: 15 },
];

export default function TestingSummary() {
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);
  const maxTotal = 41;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: 14,
        width: '100%',
      }}
    >
      {/* Left: Interactive Horizontal Bar Chart (Groups A-M) */}
      <div
        style={{
          background: 'rgba(11, 27, 50, 0.75)',
          border: '1px solid rgba(87, 213, 245, 0.24)',
          borderRadius: 'var(--radius)',
          padding: '14px 16px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: 10,
          }}
        >
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#F8FAFC' }}>
            13 Kelompok Uji Fungsional Backend (167/167 Lulus)
          </div>
          <span style={{ fontSize: 10.5, fontFamily: 'var(--font-mono)', color: '#4ADE80' }}>
            19 Nov 2026 · 15,7 dtk
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {TEST_GROUPS.map((g) => {
            const widthPct = Math.max(8, (g.total / maxTotal) * 100);
            const isHovered = hoveredGroup === g.group;
            return (
              <div
                key={g.group}
                onMouseEnter={() => setHoveredGroup(g.group)}
                onMouseLeave={() => setHoveredGroup(null)}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '140px 1fr 48px',
                  alignItems: 'center',
                  gap: 8,
                  padding: '2px 4px',
                  borderRadius: 4,
                  background: isHovered ? 'rgba(87, 213, 245, 0.1)' : 'transparent',
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    color: '#E2E8F0',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                  title={`${g.group}: ${g.name}`}
                >
                  <strong style={{ color: '#57D5F5' }}>{g.group}.</strong> {g.name}
                </span>
                <div
                  style={{
                    height: 8,
                    borderRadius: 4,
                    background: 'rgba(255, 255, 255, 0.06)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${widthPct}%`,
                      height: '100%',
                      background: isHovered ? '#4ADE80' : '#22C55E',
                      borderRadius: 4,
                      transition: 'background 0.15s',
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10.5,
                    color: '#4ADE80',
                    textAlign: 'right',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {g.passed}/{g.total}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Separated Scope Metrics & Test-Env Performance Benchmark */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Suite Scope Cards (not summed together) */}
        <div
          style={{
            background: 'rgba(11, 27, 50, 0.75)',
            border: '1px solid rgba(87, 213, 245, 0.24)',
            borderRadius: 'var(--radius)',
            padding: '12px 14px',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC', marginBottom: 8 }}>
            Cakupan Pengujian Lintas Lapisan (Scope Terpisah)
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: 8,
            }}
          >
            <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)' }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#4ADE80', fontVariantNumeric: 'tabular-nums' }}>
                167/167
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#F8FAFC' }}>Backend Checks</div>
              <div style={{ fontSize: 10, color: '#94A3B8' }}>HTTP + PostgreSQL uji</div>
            </div>
            <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)' }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#57D5F5', fontVariantNumeric: 'tabular-nums' }}>
                27/27 · 11/11
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#F8FAFC' }}>Admin CMS</div>
              <div style={{ fontSize: 10, color: '#94A3B8' }}>Unit & Full-Stack E2E</div>
            </div>
            <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)' }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#FBBF24', fontVariantNumeric: 'tabular-nums' }}>
                108/108
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#F8FAFC' }}>Frontend Vitest</div>
              <div style={{ fontSize: 10, color: '#94A3B8' }}>Laporan M4 · 0 svelte-check</div>
            </div>
          </div>
        </div>

        {/* Performance Benchmark (Test Environment) */}
        <div
          style={{
            background: 'rgba(11, 27, 50, 0.75)',
            border: '1px solid rgba(56, 189, 248, 0.28)',
            borderRadius: 'var(--radius)',
            padding: '12px 14px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC' }}>
              Benchmark Performa Backend
            </span>
            <span style={{ fontSize: 10, color: '#FBBF24', fontWeight: 600 }}>
              Lingkungan Pengujian (Bukan Produksi)
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 8,
            }}
          >
            <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#57D5F5', fontVariantNumeric: 'tabular-nums' }}>
                6,9 ms
              </div>
              <div style={{ fontSize: 11, color: '#E2E8F0' }}>Cold-cache Public GET</div>
              <div style={{ fontSize: 10, color: '#94A3B8' }}>Target uji: &lt; 200 ms</div>
            </div>
            <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#4ADE80', fontVariantNumeric: 'tabular-nums' }}>
                0,7 ms
              </div>
              <div style={{ fontSize: 11, color: '#E2E8F0' }}>Warm-cache p95</div>
              <div style={{ fontSize: 10, color: '#94A3B8' }}>Target uji: &lt; 50 ms</div>
            </div>
            <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#38BDF8', fontVariantNumeric: 'tabular-nums' }}>
                1.777 req/s
              </div>
              <div style={{ fontSize: 11, color: '#E2E8F0' }}>Concurrent Throughput</div>
              <div style={{ fontSize: 10, color: '#94A3B8' }}>Error rate tercatat: 0,00%</div>
            </div>
            <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(8, 24, 39, 0.85)' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#FBBF24', fontVariantNumeric: 'tabular-nums' }}>
                63,6 ms
              </div>
              <div style={{ fontSize: 11, color: '#E2E8F0' }}>Admin CRUD Cycle p95</div>
              <div style={{ fontSize: 10, color: '#94A3B8' }}>Target uji: &lt; 300 ms</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
