import React from 'react';
import './DashboardSkeleton.css';

const Bone = ({ className = '', style = {} }) => (
  <div className={`ds-bone ${className}`} style={style} />
);

/* ── Profile Widget Skeleton ── */
const ProfileWidgetSkeleton = () => (
  <div className="stats-card ds-profile-widget">
    {/* Tab header */}
    <Bone style={{ width: 160, height: 13, borderRadius: 4, marginBottom: 18 }} />
    <div style={{ width: '60%', height: 2, background: '#e5e7eb', marginBottom: 20 }} />

    {/* Avatar + name */}
    <div className="ds-row" style={{ gap: 12, marginBottom: 20 }}>
      <Bone style={{ width: 48, height: 48, borderRadius: '50%', flexShrink: 0 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Bone style={{ width: '55%', height: 13, borderRadius: 4 }} />
        <Bone style={{ width: '40%', height: 11, borderRadius: 4 }} />
      </div>
    </div>

    {/* Progress row */}
    <div className="ds-row" style={{ gap: 12, alignItems: 'center' }}>
      <Bone style={{ width: 44, height: 44, borderRadius: '50%' }} />
      <Bone style={{ flex: 1, height: 10, borderRadius: 20 }} />
    </div>
  </div>
);

/* ── Stat Card Skeleton ── */
const StatCardSkeleton = ({ iconColor }) => (
  <div className="stats-card flex flex-col items-center gap-4">
    <Bone
        style={{
          width: 48, height: 48, borderRadius: 8, flexShrink: 0,
          background: iconColor === 'red' ? '#FEE2E2'
            : iconColor === 'dark' ? '#e5e7eb'
            : '#374151',
          animationDelay: '0.2s',
        }}
        className='invisible  md:visible'
      />
    <div className="stats-card-content flex flex-col items-center">
      
      <div className="stats-card-info">
        <Bone style={{ width: 110, height: 12, borderRadius: 4, marginBottom: 14 }} />
        <Bone style={{ width: 60, height: 36, borderRadius: 6, marginBottom: 10 }} />
      </div>
      
    </div>
  </div>
);

/* ── Event Card inside carousel ── */
const EventCardSkeleton = () => (
  <div className="ds-event-card-sk">
    <Bone style={{ width: '100%', height: '62%', borderRadius: 0 }} />
    <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Bone style={{ width: '75%', height: 14, borderRadius: 4 }} />
      <Bone style={{ width: '50%', height: 11, borderRadius: 4 }} />
      <Bone style={{ width: '35%', height: 10, borderRadius: 4 }} />
    </div>
  </div>
);

/* ── Event Panel Skeleton ── */
const EventPanelSkeleton = ({ title }) => (
  <div className="event-body">
    <div className="dashboard-card-header">
      <Bone style={{ width: 140, height: 16, borderRadius: 5 }} />
    </div>
    <div className="dashboard-card ds-event-panel">
      <div className="ds-carousel-row">
        <EventCardSkeleton />
        <EventCardSkeleton />
      </div>
    </div>
  </div>
);

/* ── MAIN EXPORT ── */
export default function DashboardSkeleton() {
  return (
    <main>
      <div className="doc-dashboard-section">

        {/* Stats Grid */}
        <div className="stats-grid">
          <ProfileWidgetSkeleton />
          <StatCardSkeleton iconColor="red" />
          <StatCardSkeleton iconColor="gray" />
          <StatCardSkeleton iconColor="dark" />
        </div>

        {/* Event Panels */}
        <div className="dashboard-grid">
          <EventPanelSkeleton />
          <EventPanelSkeleton />
        </div>

      </div>
    </main>
  );
}
