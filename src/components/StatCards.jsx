import { useState, useEffect, useRef } from 'react';

// Animated count-up number hook
function useCountUp(target, duration = 900) {
  const [display, setDisplay] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    const start = performance.now();
    const from = 0;
    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setDisplay(Math.round(from + (target - from) * eased));
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration]);

  return display;
}

function StatCard({ label, value, icon, colorClass = '', sub, delay = 0, showBar, barPct }) {
  const animated = useCountUp(typeof value === 'number' ? value : 0, 900 + delay * 100);
  const display = typeof value === 'number' ? animated : value;

  return (
    <div
      className="glass-panel stat-card"
      style={{ animationDelay: `${delay * 0.06}s`, animation: 'fade-in-up 0.4s var(--ease-out) both' }}
    >
      <div className="stat-card-icon">{icon}</div>
      <div className="stat-card-label">{label}</div>
      <div className={`stat-card-value ${colorClass}`}>{display}{typeof value === 'number' && label.includes('%') ? '%' : ''}</div>
      {sub && <div className="stat-card-sub">{sub}</div>}
      {showBar && (
        <div className="stat-pass-bar">
          <div className="stat-pass-bar-fill" style={{ width: `${barPct}%` }} />
        </div>
      )}
    </div>
  );
}

function StatCards({ students, passThreshold }) {
  if (!students.length) {
    return (
      <div className="stat-cards-grid">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="glass-panel stat-card" style={{ opacity: 0.35 }}>
            <div className="stat-card-icon">—</div>
            <div className="stat-card-label">NO DATA</div>
            <div className="stat-card-value">—</div>
          </div>
        ))}
      </div>
    );
  }

  const total   = students.length;
  const passed  = students.filter((s) => s.score >= passThreshold).length;
  const failed  = total - passed;
  const mean    = Math.round(students.reduce((a, s) => a + s.score, 0) / total);
  const sorted  = [...students].map((s) => s.score).sort((a, b) => a - b);
  const mid     = Math.floor(sorted.length / 2);
  const median  = sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
  const top     = Math.max(...students.map((s) => s.score));
  const passRate = Math.round((passed / total) * 100);

  const cards = [
    { label: 'Total Students', value: total,    icon: '◈', colorClass: '',           sub: 'enrolled',              delay: 0 },
    { label: 'Passed',         value: passed,   icon: '✓', colorClass: 'pass-color', sub: `≥ ${passThreshold} pts`, delay: 1 },
    { label: 'Failed',         value: failed,   icon: '✕', colorClass: 'fail-color', sub: `< ${passThreshold} pts`, delay: 2 },
    { label: 'Mean Score',     value: mean,     icon: '≈', colorClass: '',           sub: 'class average',          delay: 3 },
    { label: 'Median Score',   value: median,   icon: '⌖', colorClass: 'warn-color', sub: 'midpoint value',         delay: 4 },
    { label: 'Top Score',      value: top,      icon: '▲', colorClass: '',           sub: 'class high',             delay: 5,
      showBar: true, barPct: passRate },
  ];

  return (
    <div className="stat-cards-grid">
      {cards.map((c) => (
        <StatCard key={c.label} {...c} />
      ))}
    </div>
  );
}

export default StatCards;
