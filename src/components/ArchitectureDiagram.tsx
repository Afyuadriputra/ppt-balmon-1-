export default function ArchitectureDiagram() {
  return (
    <div
      style={{
        background: 'rgba(11, 27, 50, 0.75)',
        border: '1px solid rgba(87, 213, 245, 0.24)',
        borderRadius: 'var(--radius)',
        padding: '16px 18px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 700, color: '#F8FAFC' }}>
          Repository Provider Pattern — Alternatif Sumber Data Terabstraksi
        </div>
        <span
          style={{
            fontSize: 10.5,
            fontFamily: 'var(--font-mono)',
            color: '#FBBF24',
            background: 'rgba(161, 98, 7, 0.2)',
            border: '1px solid rgba(251, 191, 36, 0.35)',
            padding: '2px 8px',
            borderRadius: 6,
          }}
        >
          Status Dokumen: PROPOSED — PENDING OWNER REVIEW
        </span>
      </div>

      {/* Two Parallel Source Branches -> Provider -> Mapping -> UI */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: 12,
          alignItems: 'center',
        }}
      >
        {/* Branch A & Branch B (Alternative Sources) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 8,
              background: 'rgba(8, 24, 39, 0.85)',
              border: '1px solid rgba(74, 222, 128, 0.35)',
            }}
          >
            <div style={{ fontSize: 10, fontWeight: 700, color: '#4ADE80' }}>
              MODE A · STATIC
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#F8FAFC' }}>
              22 Canonical JSON
            </div>
            <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>
              Static Repository + 8 JSON Schema
            </div>
          </div>

          <div
            style={{
              textAlign: 'center',
              fontSize: 10.5,
              fontWeight: 700,
              color: '#94A3B8',
            }}
          >
            — ATAU (Alternatif) —
          </div>

          <div
            style={{
              padding: '10px 12px',
              borderRadius: 8,
              background: 'rgba(8, 24, 39, 0.85)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
            }}
          >
            <div style={{ fontSize: 10, fontWeight: 700, color: '#38BDF8' }}>
              MODE B · REST API
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#F8FAFC' }}>
              24 Public Endpoints
            </div>
            <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>
              API Repository (HTTP Client)
            </div>
          </div>
        </div>

        {/* Provider Abstraction */}
        <div
          style={{
            padding: '14px 12px',
            borderRadius: 10,
            background: 'linear-gradient(135deg, rgba(37, 99, 166, 0.35), rgba(8, 24, 39, 0.9))',
            border: '1.5px solid rgba(87, 213, 245, 0.45)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 700, color: '#57D5F5' }}>
            ABSTRAKSI KONTRAK
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#F8FAFC', marginTop: 3 }}>
            Repository Provider
          </div>
          <div style={{ fontSize: 11, color: '#CBD5E1', marginTop: 4 }}>
            Pemilihan sumber data independen per domain via konfigurasi tanpa mengubah UI
          </div>
        </div>

        {/* Domain Mapping */}
        <div
          style={{
            padding: '14px 12px',
            borderRadius: 10,
            background: 'rgba(8, 24, 39, 0.85)',
            border: '1px solid rgba(251, 191, 36, 0.35)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 700, color: '#FBBF24' }}>
            TRANSFORMASI
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#F8FAFC', marginTop: 3 }}>
            Domain Mappers
          </div>
          <div style={{ fontSize: 11, color: '#CBD5E1', marginTop: 4 }}>
            8 Domain Bisnis · TypeScript 6.0.3 · Normalisasi tipe data
          </div>
        </div>

        {/* SvelteKit UI */}
        <div
          style={{
            padding: '14px 12px',
            borderRadius: 10,
            background: 'rgba(8, 24, 39, 0.85)',
            border: '1px solid rgba(87, 213, 245, 0.3)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 700, color: '#57D5F5' }}>
            PRESENTATION LAYER
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#F8FAFC', marginTop: 3 }}>
            SvelteKit 2 + Svelte 5
          </div>
          <div style={{ fontSize: 11, color: '#CBD5E1', marginTop: 4 }}>
            11 Rute Publik · Tailwind 4.3 · D3-Geo RiauMap · Preferensi Aksesibilitas
          </div>
        </div>
      </div>
    </div>
  );
}
