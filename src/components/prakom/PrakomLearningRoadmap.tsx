import { useState } from 'react';
import { getActivitiesByIds } from '../../data/prakom';

interface PriorityGroup {
  id: string;
  priorityLabel: string;
  title: string;
  color: string;
  competency: string;
  activityIds: number[];
  reason: string;
  successIndicator: string;
  prerequisites: string;
  approvalNote: string;
}

const ROADMAP_GROUPS: PriorityGroup[] = [
  {
    id: 'p1',
    priorityLabel: 'PRIORITAS 1 · USULAN PEMBELAJARAN',
    title: 'Data Governance & Operational Readiness',
    color: '#38BDF8',
    competency: 'Pengelolaan Data & Manajemen Risiko TI',
    activityIds: [5, 18, 21, 26, 27],
    reason:
      'Fondasi backend, DBML, dan security controls sudah tersedia, namun aspek tata kelola operasional (BI, backup/restore nyata, retensi, klasifikasi kerahasiaan, dan pengumpulan data audit TI) masih menjadi gap utama.',
    successIndicator:
      'Tersedia draf matriks klasifikasi data, dokumen retensi, log uji restore DB, serta prototipe dashboard analitik spektrum.',
    prerequisites: 'Akses lingkungan staging database PostgreSQL dan dataset sampel non-sensitif.',
    approvalNote: 'Memerlukan persetujuan izin akses & pendampingan mentor Balmon.',
  },
  {
    id: 'p2',
    priorityLabel: 'PRIORITAS 2 · USULAN PEMBELAJARAN',
    title: 'IT Service & Infrastructure Exposure',
    color: '#FBBF24',
    competency: 'Manajemen Layanan TI & Infrastruktur TI',
    activityIds: [1, 2, 31, 33, 38, 39, 44],
    reason:
      'Pengalaman magang saat ini kuat di level perangkat lunak, sedangkan domain Manajemen Layanan TI dan Infrastruktur TI masih belum memiliki bukti implementasi langsung.',
    successIndicator:
      'Tersusun draf katalog layanan TI internal, laporan uji kesiapan deployment server, dan analisis health/resource server.',
    prerequisites: 'Pendampingan tim teknis/infrastruktur dan jadwal observasi operasional.',
    approvalNote: 'Memerlukan izin mentor untuk observasi layanan dan lingkungan server uji.',
  },
  {
    id: 'p3',
    priorityLabel: 'PRIORITAS 3 · USULAN PEMBELAJARAN',
    title: 'GIS & Intelligent Spectrum Monitoring',
    color: '#4ADE80',
    competency: 'Sistem Informasi & Multimedia (Area TI Khusus / Spasial)',
    activityIds: [54, 56, 57, 58],
    reason:
      'Sudah terdapat peta Riau D3-Geo pada frontend dan skrip monitoring Python FLRig, sehingga pengembangan lanjutan ke peta tematik GIS dan deteksi audio otomatis RMS/dBFS sangat relevan bagi tugas pokok Balmon.',
    successIndicator:
      'Integrasi log pemantauan ke PostgreSQL, peta tematik wilayah pengawasan 12 kab/kota, serta modul evaluasi sinyal audio otomatis.',
    prerequisites: 'Dataset koordinat pemantauan yang diizinkan dan perangkat uji transceiver/audio loop.',
    approvalNote: 'Memerlukan validasi substansi teknis dari mentor Balmon.',
  },
];

export default function PrakomLearningRoadmap() {
  const [activeId, setActiveId] = useState<string>('p1');
  const active = ROADMAP_GROUPS.find((g) => g.id === activeId) || ROADMAP_GROUPS[0];
  const activities = getActivitiesByIds(active.activityIds);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
      {/* Priority Selector Tabs */}
      <div
        role="tablist"
        aria-label="Prioritas Target Pengembangan Kompetensi"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 10,
        }}
      >
        {ROADMAP_GROUPS.map((group) => {
          const isSelected = group.id === active.id;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(group.id)}
              style={{
                textAlign: 'left',
                padding: '10px 14px',
                borderRadius: 10,
                cursor: 'pointer',
                background: isSelected
                  ? 'rgba(15, 54, 94, 0.72)'
                  : 'rgba(8, 24, 39, 0.72)',
                border: isSelected
                  ? `1.5px solid ${group.color}`
                  : '1px solid rgba(148, 163, 184, 0.22)',
                color: '#F8FAFC',
              }}
            >
              <div style={{ fontSize: 10, fontWeight: 700, color: group.color }}>
                {group.priorityLabel}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 2 }}>
                {group.title}
              </div>
              <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>
                {group.activityIds.length} butir target · {group.competency}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Priority Detail Panel */}
      <div
        role="tabpanel"
        style={{
          background: 'rgba(11, 27, 50, 0.78)',
          border: `1px solid ${active.color}55`,
          borderRadius: 'var(--radius)',
          padding: '14px 16px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: 14,
        }}
      >
        {/* Left: Target Activities & Expected Outputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: active.color }}>
            Daftar Butir Target (Usulan Pembelajaran)
          </div>
          {activities.map((act) => (
            <div
              key={act.id}
              style={{
                padding: '8px 10px',
                borderRadius: 8,
                background: 'rgba(8, 24, 39, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC' }}>
                <span style={{ fontFamily: 'var(--font-mono)', color: active.color }}>
                  #{act.id}
                </span>{' '}
                {act.displayTitle}
              </div>
              <div style={{ fontSize: 11, color: '#CBD5E1', marginTop: 2 }}>
                <strong>Output Usulan:</strong> {act.expectedLearningOutput}
              </div>
            </div>
          ))}
        </div>

        {/* Right: Rationale, Success Indicator, Prerequisites & Approval */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8' }}>
              ALASAN PEMILIHAN PRIORITAS
            </div>
            <p style={{ margin: '3px 0 0', fontSize: 12.5, color: '#E2E8F0', lineHeight: 1.5 }}>
              {active.reason}
            </p>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#4ADE80' }}>
              INDIKATOR KEBERHASILAN
            </div>
            <p style={{ margin: '3px 0 0', fontSize: 12, color: '#E2E8F0', lineHeight: 1.45 }}>
              {active.successIndicator}
            </p>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#FBBF24' }}>
              PRASYARAT & PENDAMPINGAN
            </div>
            <p style={{ margin: '3px 0 0', fontSize: 12, color: '#FEF3C7', lineHeight: 1.45 }}>
              {active.prerequisites} — {active.approvalNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
