import { useState, useEffect } from 'react';

function Header({ studentCount, onExport }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');
  const clockStr = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;
  const dateStr = time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <header className="glass-panel app-header">
      <div className="header-brand">
        <span className="header-eyebrow">
          <span style={{ color: 'var(--holo-dim)', marginRight: '0.35rem' }}>◆</span>
          ACADEMIC INTELLIGENCE PLATFORM
          <span style={{ opacity: 0.4, marginLeft: '0.5rem' }}>SYS::v3.0</span>
        </span>
        <h1 className="header-title">NEXUS ACADEMY</h1>
      </div>

      <div className="header-right">
        <div className="header-clock" aria-label="Current time">
          <span style={{ opacity: 0.35, fontSize: '0.7rem', marginRight: '0.3rem', fontWeight: 400 }}>⏱</span>
          {clockStr}
        </div>
        <div className="header-status-row">
          <div className="status-chip">
            <span className="status-dot" aria-hidden="true" />
            SYSTEM ONLINE
          </div>
          <div className="status-chip">
            <span className="status-dot" aria-hidden="true" />
            {studentCount} RECORDS
          </div>
          <div className="status-chip" title={dateStr}>
            {dateStr.toUpperCase()}
          </div>
          <button
            className="header-export-btn"
            onClick={onExport}
            title="Export all students as CSV"
            aria-label="Export CSV"
          >
            ↓ EXPORT CSV
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
