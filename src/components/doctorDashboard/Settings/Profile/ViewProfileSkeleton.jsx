import React from 'react';
import './ViewProfileSkeleton.css';

/* ─── Individual shimmer blocks ─── */
const Bone = ({ className = '', style = {} }) => (
  <div className={`sk-bone ${className}`} style={style} />
);

/* ─── Sidebar skeleton ─── */
const SidebarSkeleton = () => (
  <aside className="vp-sidebar sk-sidebar">
    {/* Logo area */}
    <div className="vp-sb-brand">
      <Bone className="sk-logo" />
    </div>

    {/* Doctor card */}
    <div className="vp-sb-doc-card" style={{ gap: 12 }}>
      <Bone className="sk-avatar" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Bone style={{ width: '80%', height: 12, borderRadius: 4 }} />
        <Bone style={{ width: '55%', height: 10, borderRadius: 4 }} />
      </div>
    </div>

    {/* Nav items */}
    <nav className="vp-nav">
      {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} className="vp-nb" style={{ pointerEvents: 'none' }}>
          <Bone style={{ width: 20, height: 10, borderRadius: 3 }} />
          <Bone style={{ width: `${55 + (i % 3) * 15}%`, height: 11, borderRadius: 4 }} />
        </div>
      ))}
    </nav>

    {/* Edit button */}
    <Bone className="sk-edit-btn" />
  </aside>
);

/* ─── Hero (Overview) skeleton ─── */
const HeroSkeleton = () => (
  <div className="vp-hero sk-hero">
    <div className="vp-hero-accent" />

    {/* Photo column */}
    <div className="vp-photo-col" style={{ alignItems: 'center' }}>
      <div className="vp-photo-outer">
        <Bone style={{ width: 200, height: 240, borderRadius: '4px 4px 0 0' }} />
        {/* Badge */}
        <div
          style={{
            position: 'absolute', bottom: -16, right: -12,
            width: 70, height: 70, borderRadius: '50%',
          }}
        >
          <Bone style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
        </div>
      </div>
      {/* Strip tags */}
      <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
        <Bone style={{ width: 70, height: 22, borderRadius: 20 }} />
        <Bone style={{ width: 6, height: 6, borderRadius: '50%', alignSelf: 'center' }} />
        <Bone style={{ width: 80, height: 22, borderRadius: 20 }} />
      </div>
    </div>

    {/* Hero info column */}
    <div className="vp-hero-info">
      {/* Pre-label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <Bone style={{ width: 28, height: 2, borderRadius: 2 }} />
        <Bone style={{ width: 140, height: 11, borderRadius: 4 }} />
      </div>

      {/* Name */}
      <Bone style={{ width: '60%', height: 52, borderRadius: 6, marginBottom: 10 }} />
      {/* Designation */}
      <Bone style={{ width: '40%', height: 16, borderRadius: 4, marginBottom: 32 }} />

      {/* Divider */}
      <Bone style={{ width: '100%', height: 1, borderRadius: 1, marginBottom: 28 }} />

      {/* Contact boxes */}
      {[1, 2].map(i => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 14,
          background: 'var(--soft)', border: '1px solid var(--border)',
          borderRadius: 8, padding: '16px 20px', marginBottom: 10,
        }}>
          <Bone style={{ width: 20, height: 20, borderRadius: '50%' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Bone style={{ width: 50, height: 9, borderRadius: 3 }} />
            <Bone style={{ width: 160, height: 13, borderRadius: 4 }} />
          </div>
        </div>
      ))}
    </div>

    {/* Video column */}
    <div className="vp-video-col">
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <Bone style={{ width: 10, height: 10, borderRadius: '50%' }} />
        <Bone style={{ width: 140, height: 11, borderRadius: 4 }} />
      </div>

      {/* Video frame */}
      <div style={{
        background: 'var(--soft)', border: '1px solid var(--border)',
        borderRadius: 10, overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,.08)',
      }}>
        {/* Browser chrome */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '10px 16px', borderBottom: '1px solid var(--border)',
          background: '#f5f5f5',
        }}>
          {['#f55', '#fc0', '#3c5'].map((c, i) => (
            <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: .6 }} />
          ))}
          <Bone style={{ flex: 1, height: 10, borderRadius: 4, marginLeft: 8 }} />
        </div>
        <Bone style={{ width: '100%', height: 220 }} />
      </div>
    </div>
  </div>
);

/* ─── Stats band skeleton ─── */
const StatsBandSkeleton = () => (
  <div className="vp-stats-band">
    {Array.from({ length: 5 }).map((_, i) => (
      <div key={i} className="vp-stat-cell" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '28px 20px' }}>
        <Bone style={{ width: 60, height: 36, borderRadius: 6 }} />
        <Bone style={{ width: 100, height: 10, borderRadius: 4 }} />
      </div>
    ))}
  </div>
);

/* ─── MAIN EXPORT ─── */
export default function ViewProfileSkeleton() {
  return (
    <div className="vp vp-skeleton">
      <SidebarSkeleton />
      <main className="vp-main">
        <HeroSkeleton />
        <StatsBandSkeleton />
      </main>
    </div>
  );
}
