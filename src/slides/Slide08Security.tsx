import Slide from '../deck/Slide';
import Reveal from '../deck/Reveal';
import SecurityLayers from '../components/SecurityLayers';
import PrakomActivityTags from '../components/prakom/PrakomActivityTags';
import { IconShield } from '../components/Icons';

interface SlideProps {
  nav?: string;
  notes?: string;
}

export default function Slide08Security({
  nav = 'Keamanan Sistem',
  notes = 'Pada aspek keamanan dan kualitas sistem (EV-SEC-01), kontrol keamanan telah diimplementasikan pada source backend, meliputi Argon2id, persistent DB-backed session cookies, RBAC 4 role, CSRF, CORS, rate limiting, security headers, validasi upload media, serta atomic audit logging. Pengujian mencatat M6 security hardening 5/5 PASS dan negative security checks 9/9 PASS. Penting dicatat bahwa hasil ini berasal dari pengujian skenario negatif tertentu di lingkungan uji, bukan klaim keamanan absolut atau verifikasi produksi.',
}: SlideProps) {
  return (
    <Slide full nav={nav} notes={notes}>
      <div
        style={{
          padding: 'var(--gutter-y) var(--gutter)',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <Reveal>
              <div
                className="kicker"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: 'var(--primary)',
                }}
              >
                <IconShield style={{ width: 14, height: 14 }} />
                PROYEK F · KEAMANAN &amp; KUALITAS SISTEM (EV-SEC-01)
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="headline"
                style={{ fontSize: 'clamp(22px, 3.2vw, 38px)', margin: '4px 0 4px' }}
              >
                Arsitektur <span className="accent-text">Keamanan Berlapis</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ fontSize: 'clamp(12.5px, 1.25vw, 15px)', color: 'var(--fg-muted)', margin: 0 }}>
                Memisahkan secara tegas antara kontrol yang terimplementasi, hasil pengujian negatif, dan kesiapan operasional.
              </p>
            </Reveal>
          </div>

          <PrakomActivityTags activityIds={[24, 25, 49]} />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 14,
            alignItems: 'start',
          }}
        >
          {/* Left: 5-Layer Security Architecture */}
          <SecurityLayers />

          {/* Right: Implementation vs Testing vs Deployment Readiness */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 10,
                background: 'rgba(21, 128, 61, 0.16)',
                border: '1px solid rgba(74, 222, 128, 0.32)',
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#4ADE80', marginBottom: 4 }}>
                TERCATAT PADA PENGUJIAN KEAMANAN
              </div>
              <div style={{ fontSize: 12, color: '#E2E8F0', lineHeight: 1.5 }}>
                • M6 Security Hardening: <strong>5/5 PASS</strong><br />
                • Negative Security Functional Checks: <strong>9/9 PASS</strong><br />
                <span style={{ fontSize: 11, color: '#94A3B8' }}>
                  (Kedua suite dapat memiliki overlap skenario sehingga tidak dijumlahkan sebagai total unik.)
                </span>
              </div>
            </div>

            <div
              style={{
                padding: '12px 14px',
                borderRadius: 10,
                background: 'rgba(11, 27, 50, 0.78)',
                border: '1px solid rgba(87, 213, 245, 0.25)',
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#57D5F5', marginBottom: 4 }}>
                KESIAPAN OPERASIONAL (RUNBOOK &amp; TEMPLATE)
              </div>
              <div style={{ fontSize: 12, color: '#CBD5E1', lineHeight: 1.5 }}>
                Tersedia structured logging, request ID, health checks, template konfigurasi reverse proxy, dan operational runbook.
              </div>
            </div>

            <div
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                background: 'rgba(161, 98, 7, 0.16)',
                border: '1px solid rgba(251, 191, 36, 0.3)',
                fontSize: 11.5,
                color: '#FEF3C7',
                lineHeight: 1.45,
              }}
            >
              <strong>Batasan Klaim:</strong> Pengujian dilakukan terhadap skenario negatif tertentu pada lingkungan uji — bukan klaim sistem 100% aman atau verifikasi keamanan server produksi instansi.
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
