const SECURITY_TIERS = [
  {
    layer: 'LAPISAN 1 · AUTHENTICATION',
    title: 'Argon2id Password Hashing',
    details: 'Verifikasi kredensial terenkripsi dengan Argon2id serta batas kedaluwarsa login/logout.',
    color: '#57D5F5',
  },
  {
    layer: 'LAPISAN 2 · SESSION & AUTHORIZATION',
    title: 'Persistent DB Session & RBAC 4 Role',
    details: 'HTTP-only & SameSite cookies tersimpan di PostgreSQL; guard akses role (super_admin, reviewer_publisher, content_editor, data_operator).',
    color: '#38BDF8',
  },
  {
    layer: 'LAPISAN 3 · REQUEST SECURITY CONTROLS',
    title: 'CSRF, CORS, Rate Limiting & Headers',
    details: 'Proteksi CSRF, kebijakan CORS, pembatasan laju request, security headers, body limit, dan trusted proxy anti-IP spoofing.',
    color: '#FBBF24',
  },
  {
    layer: 'LAPISAN 4 · APPLICATION VALIDATION',
    title: 'Validasi Input & Upload Media',
    details: 'Validator skema input, sanitasi pesan error, pemeriksaan signature/MIME berkas media, dan proteksi path traversal.',
    color: '#4ADE80',
  },
  {
    layer: 'LAPISAN 5 · DATA INTEGRITY & AUDIT',
    title: 'Transactional Writes & Atomic Audit Log',
    details: 'Constraint database, konsistensi cache (commit-before-cache-invalidation), dan pencatatan audit log atomik.',
    color: '#A78BFA',
  },
];

export default function SecurityLayers() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
      {SECURITY_TIERS.map((tier, idx) => (
        <div
          key={tier.layer}
          style={{
            display: 'grid',
            gridTemplateColumns: '28px 1fr',
            gap: 12,
            alignItems: 'center',
            padding: '10px 14px',
            borderRadius: 10,
            background: 'rgba(11, 27, 50, 0.78)',
            border: `1px solid ${tier.color}44`,
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 6,
              background: `${tier.color}22`,
              border: `1px solid ${tier.color}66`,
              color: tier.color,
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {idx + 1}
          </div>
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'baseline' }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: tier.color, letterSpacing: '0.06em' }}>
                {tier.layer}
              </span>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: '#F8FAFC' }}>
                {tier.title}
              </span>
            </div>
            <div style={{ fontSize: 11.5, color: '#CBD5E1', marginTop: 2, lineHeight: 1.4 }}>
              {tier.details}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
