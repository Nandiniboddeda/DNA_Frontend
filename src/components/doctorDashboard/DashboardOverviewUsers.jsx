import { useState, useEffect, useRef } from "react";
import { Users, Calendar, FileText } from "lucide-react";
import { useAuth } from '../../context/AuthContext';
import { useAppNavigate } from "../../helpers/navigateHelper";
import { LoaderIcon } from "../icons/Loader";
import CompactProfileWidget from './Dashboard/CompactProfileWidget/CompactProfileWidget';
import EventCarousel from '../eventCard/EventScrolling';
import ComingPopUp from '../../reusableComponents/ComingPopUp';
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

  function buildChartData() {
    const raw = JSON.parse(localStorage.getItem('dna_activity_log') || '[]');
    const now = new Date();
    const labels = [], loginCounts = [], logoutCounts = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
      const dayEnd = dayStart + 86400000;
      loginCounts.push(raw.filter(e => e.type === 'login'  && e.ts >= dayStart && e.ts < dayEnd).length);
      logoutCounts.push(raw.filter(e => e.type === 'logout' && e.ts >= dayStart && e.ts < dayEnd).length);
      labels.push(label);
    }
    return { labels, loginCounts, logoutCounts };
  }

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js';
    script.onload = () => {
      const { labels, loginCounts, logoutCounts } = buildChartData();
      const ctx = canvasRef.current.getContext('2d');
      chartRef.current = new window.Chart(ctx, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            { label: 'Logins',  data: loginCounts,  backgroundColor: '#378ADD', borderRadius: 4, barPercentage: 0.6, categoryPercentage: 0.7 },
            { label: 'Logouts', data: logoutCounts, backgroundColor: '#E03131', borderRadius: 4, barPercentage: 0.6, categoryPercentage: 0.7 },
          ],
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { backgroundColor: '#111', titleColor: '#fff', bodyColor: '#ccc', padding: 10,
              callbacks: { label: i => ` ${i.raw} ${i.dataset.label.toLowerCase()}` } },
          },
          scales: {
            x: { grid: { display: false }, border: { display: false }, ticks: { font: { family: 'DM Sans', size: 11 }, color: '#9B9B9B' } },
            y: { min: 0, ticks: { stepSize: 4, font: { family: 'DM Sans', size: 11 }, color: '#9B9B9B', precision: 0 }, grid: { color: '#F0F0F0' }, border: { display: false } },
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

  return <div className="chart-area"><canvas ref={canvasRef} /></div>;
}

// ── Dashboard Root ─────────────────────────────────────────────────────────
export default function DashboardOverviewUsers() {
  const { upcomingEvents, setUpcomingEvents, currentEvents,
    setCurrentEvents, pastEvents, setPastEvents,setAccess,homePageData,setHomePageData ,isHomePageLoading} = useAuth();
  const navigate = useAppNavigate();
  const [showPopup, setShowPopup] = useState(false);

  const handleFilterClick = () => {
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const statsData = [
    {id:1,label:"Total Doctors",icon:<Users size={24}/>,data:homePageData?.data?.usersCount,bgColor:"red",path:"/network?initialValue=find-doctors"},
    {id:2,label:"Total Events",icon:<Calendar size={24} />,data: homePageData?.data?.allEvents?.length,bgColor:"black",path:"/events?eventsType=currentEvents"},
    {id:3,label:"Pending Requests",icon:<FileText size={24} />,data:homePageData?.data?.pendingRequestsCount,bgColor:"white",path:"/network?initialValue=pendingRequests"},
    {id:4, label:"Total Chapters",icon: <FileText size={24} />, data:"0"}
  ];

  return (
    <div className="dashboard-root">
      {/* HEADER */}
      <div className="header">
        <div className="header-title">
          <h1>Dashboard Overview</h1>
          <p>Track doctor profile completion, manage upcoming and ongoing events, and grow your professional network.</p>
        </div>
        <div className="header-actions">
          <button className="btn-filter" onClick={handleFilterClick}>
            <IconFilter />
            Filter Queue
          </button>
          {/* <button className="btn-report">
            <IconReport />
            Generate Report
          </button> */}
        </div>
      </div>

      {/* LAYOUT */}
      <div className="layout">
        {/* LEFT */}
        <div className="left-panel">
          <div className="section-header">
            <div className="section-title">
              <h2>Events</h2>
              
            </div>
            <span className="view-all" onClick={()=>navigate("/events?eventsType=currentEvents")}>View All</span>
          </div>

          <div className="doc-dashboard-grid-vertical">
            <div className='event-body'>
              <div className="doc-dashboard-card-header">
                <h3 className="doc-dashboard-card-title">Upcoming Events</h3>
              </div>
              <div className="doc-dashboard-card">
                <EventCarousel events={upcomingEvents} />
              </div>
            </div>
            <div className='event-body'>
              <div className="doc-dashboard-card-header">
                <h3 className="doc-dashboard-card-title">Ongoing Events</h3>
              </div>
              <div className="doc-dashboard-card">
                <EventCarousel events={currentEvents} />
              </div>
            </div>
            
          </div>
        </div>

        {/* RIGHT */}
        <div className="right-panel">
          <CompactProfileWidget />
          <div className="stat-grid">
            {statsData.map(stats => (
              <div className="stat-card cursor-pointer" key={stats.id} onClick={() => navigate(stats.path)}>
                <div className={`stat-icon ${stats.bgColor}`}>
                  {stats.icon}
                </div>
                <div className="stat-content">
                  <div className="stat-value">
                    {(isHomePageLoading ? <LoaderIcon /> : stats.data) ?? 0}
                  </div>
                  <div className="stat-label">{stats.label}</div>
                  <div className="stat-delta">Click to view</div>
                </div>
              </div>
            ))}
          </div>
          <div className="chart-card">
            <div className="chart-title">Login & Logout Activity</div>
                  <ApprovalsChart />
          </div>
        </div>
      </div>
      
      {/* Coming Soon Popup */}
      {showPopup && <ComingPopUp handleClosePopup={handleClosePopup} />}
    </div>
  );
}
