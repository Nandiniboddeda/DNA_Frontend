import { useState, useEffect, useRef } from "react";
import "./DashboardOverviewUsers.css";

// ── SVG Icons ──────────────────────────────────────────────────────────────
const IconFilter = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

const IconReport = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

const IconClock = ({ stroke = "currentColor" }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const IconPin = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconCheck = () => (
  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="2 6 5 9 10 3" />
  </svg>
);

const IconApprove = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const IconDocFile = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E03131" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const IconTrend = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A73E8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const IconAlert = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E03131" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const DocPdfIcon = () => (
  <svg width="32" height="36" viewBox="0 0 32 36" fill="none">
    <rect x="0" y="0" width="32" height="36" rx="4" fill="#F3F3F3" />
    <rect x="4" y="8" width="18" height="2.5" rx="1" fill="#D0D0D0" />
    <rect x="4" y="13" width="24" height="2.5" rx="1" fill="#D0D0D0" />
    <rect x="4" y="18" width="20" height="2.5" rx="1" fill="#D0D0D0" />
    <rect x="4" y="23" width="16" height="2.5" rx="1" fill="#D0D0D0" />
  </svg>
);

const DocImgIcon = () => (
  <svg width="32" height="36" viewBox="0 0 32 36" fill="none">
    <rect x="0" y="0" width="32" height="36" rx="4" fill="#F3F3F3" />
    <rect x="2" y="10" width="28" height="18" rx="2" fill="#E8E8E8" />
    <rect x="6" y="14" width="12" height="8" rx="1" fill="#D0D0D0" />
    <rect x="20" y="14" width="6" height="4" rx="1" fill="#D8D8D8" />
    <rect x="20" y="20" width="6" height="2" rx="0.5" fill="#D0D0D0" />
  </svg>
);

// ── Checklist Item ─────────────────────────────────────────────────────────
function ChecklistItem({ label, description, defaultChecked = false }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className="checklist-item">
      <div className={`checkbox${checked ? " checked" : ""}`} onClick={() => setChecked(!checked)}>
        {checked && <IconCheck />}
      </div>
      <div className="check-text">
        <h4>{label}</h4>
        <p>{description}</p>
      </div>
    </div>
  );
}

// ── Doctor Card ────────────────────────────────────────────────────────────
function DoctorCard({ name, initials, avatarBg, avatarColor, specialty, location, time, status, expanded: defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div className={`doctor-card${expanded ? " expanded" : ""}`}>
      <div className="card-header" onClick={() => setExpanded(!expanded)}>
        <div
          className="avatar-placeholder"
          style={{ background: avatarBg, color: avatarColor, fontSize: "15px", fontWeight: 700 }}
        >
          {initials}
        </div>
        <div className="card-info">
          <h3>{name}</h3>
          <div className="card-meta">
            <span className="meta-item">
              <IconClock />
              {specialty}
            </span>
            <span className="dot">•</span>
            <span className="meta-item">
              <IconPin />
              {location}
            </span>
          </div>
        </div>
        <div className="card-right">
          <span className="card-time">{time}</span>
          <span className={`badge-status ${status === "In Review" ? "in-review" : "pending"}`}>{status}</span>
        </div>
        <span className="chevron">{expanded ? "⌄" : "›"}</span>
      </div>

      {expanded && (
        <div className="card-body">
          {/* Documents */}
          <div>
            <div className="section-label">
              <IconDocFile />
              Submitted Documents
            </div>
            <div className="docs-grid">
              <div className="doc-item">
                <div className="doc-icon"><DocPdfIcon /></div>
                <span className="doc-name">Medical_License.pdf</span>
              </div>
              <div className="doc-item">
                <div className="doc-icon"><DocImgIcon /></div>
                <span className="doc-name">State_ID_Front.jpg</span>
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div>
            <div className="section-label">Verification Checklist</div>
            <ChecklistItem
              label="Verify Medical License Number"
              description="Check against state board registry."
              defaultChecked={true}
            />
            <ChecklistItem
              label="Identity Match"
              description="Ensure ID photo matches profile and names align."
              defaultChecked={false}
            />
          </div>

          {/* Actions */}
          <div className="card-actions">
            <button className="btn-request">Request Info</button>
            <button className="btn-approve">
              <IconApprove />
              Approve Doctor
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Stat Card ──────────────────────────────────────────────────────────────
function StatCard({ iconClass, icon, value, label, delta, flagged }) {
  return (
    <div className={`stat-card${flagged ? " flagged" : ""}`}>
      <div className={`stat-icon ${iconClass}`}>{icon}</div>
      <div className="stat-content">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
        <div className={`stat-delta${flagged ? " alert" : ""}`}>{delta}</div>
      </div>
    </div>
  );
}

// ── Chart ──────────────────────────────────────────────────────────────────
function ApprovalsChart() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    let Chart;
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js";
    script.onload = () => {
      Chart = window.Chart;
      const ctx = canvasRef.current.getContext("2d");
      const gradient = ctx.createLinearGradient(0, 0, 0, 150);
      gradient.addColorStop(0, "rgba(224, 49, 49, 0.25)");
      gradient.addColorStop(1, "rgba(224, 49, 49, 0.0)");

      chartRef.current = new Chart(ctx, {
        type: "line",
        data: {
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          datasets: [{
            data: [14, 20, 18, 34, 28, 22, 16],
            borderColor: "#E03131",
            borderWidth: 2.5,
            backgroundColor: gradient,
            fill: true,
            tension: 0.45,
            pointRadius: 0,
            pointHoverRadius: 4,
            pointHoverBackgroundColor: "#E03131",
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: "#111",
              titleColor: "#fff",
              bodyColor: "#ccc",
              borderColor: "#333",
              borderWidth: 1,
              padding: 10,
              callbacks: {
                title: (items) => items[0].label,
                label: (item) => ` ${item.raw} approvals`,
              },
            },
          },
          scales: {
            x: {
              grid: { display: false },
              border: { display: false },
              ticks: { font: { family: "DM Sans", size: 11 }, color: "#9B9B9B" },
            },
            y: {
              min: 0,
              max: 36,
              ticks: { stepSize: 9, font: { family: "DM Sans", size: 11 }, color: "#9B9B9B" },
              grid: { color: "#F0F0F0", drawTicks: false },
              border: { display: false, dash: [4, 4] },
            },
          },
        },
      });
    };
    document.head.appendChild(script);
    return () => {
      if (chartRef.current) chartRef.current.destroy();
      if (document.head.contains(script)) document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="chart-area">
      <canvas ref={canvasRef} />
    </div>
  );
}

// ── Dashboard Root ─────────────────────────────────────────────────────────
export default function DashboardOverviewUsers() {
  return (
    <div className="dashboard-root">
      {/* HEADER */}
      <div className="header">
        <div className="header-title">
          <h1>Dashboard Overview</h1>
          <p>Manage approvals, monitor activity, and oversee chapters.</p>
        </div>
        <div className="header-actions">
          <button className="btn-filter">
            <IconFilter />
            Filter Queue
          </button>
          <button className="btn-report">
            <IconReport />
            Generate Report
          </button>
        </div>
      </div>

      {/* LAYOUT */}
      <div className="layout">
        {/* LEFT */}
        <div className="left-panel">
          <div className="section-header">
            <div className="section-title">
              <h2>Doctor Approvals</h2>
              <span className="badge-pending">24 Pending</span>
            </div>
            <span className="view-all">View All</span>
          </div>

          <DoctorCard
            name="Dr. Eleanor Vance"
            initials="EV"
            avatarBg="#f0d8c8"
            avatarColor="#c47a45"
            specialty="Neurology"
            location="Boston, MA"
            time="Oct 24, 10:30 AM"
            status="In Review"
            expanded={true}
          />
          <DoctorCard
            name="Dr. Marcus Chen"
            initials="MC"
            avatarBg="#d4e4f7"
            avatarColor="#3a6fa8"
            specialty="Cardiology"
            location="San Francisco, CA"
            time="Oct 24, 09:15 AM"
            status="Pending"
            expanded={false}
          />
          <DoctorCard
            name="Dr. Sarah Jenkins"
            initials="SJ"
            avatarBg="#e2d4f7"
            avatarColor="#7a5ea8"
            specialty="Pediatrics"
            location="Austin, TX"
            time="Oct 23, 04:45 PM"
            status="Pending"
            expanded={false}
          />
        </div>

        {/* RIGHT */}
        <div className="right-panel">
          <div className="stat-grid">
            <StatCard
              iconClass="orange"
              icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F57C00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>}
              value="42"
              label="Pending Approvals"
              delta="+4 from yesterday"
            />
            <StatCard
              iconClass="blue"
              icon={<IconTrend />}
              value="24h"
              label="Avg Approval Time"
              delta="-2h from last week"
            />
            <StatCard
              iconClass="gray"
              icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>}
              value="1,204"
              label="Accounts Verified"
              delta="+12% this month"
            />
            <StatCard
              iconClass="red"
              icon={<IconAlert />}
              value="3"
              label="Flagged Items"
              delta="Requires attention"
              flagged={true}
            />
          </div>

          <div className="chart-card">
            <div className="chart-title">Approvals Over Time</div>
            <ApprovalsChart />
          </div>
        </div>
      </div>
    </div>
  );
}
