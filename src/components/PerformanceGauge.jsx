import { useEffect, useRef } from 'react';

function PerformanceGauge({ students, passThreshold }) {
  const circleRef = useRef(null);

  const total    = students.length;
  const passed   = students.filter((s) => s.score >= passThreshold).length;
  const passRate = total > 0 ? Math.round((passed / total) * 100) : 0;

  const radius = 62;
  const cx     = 88;
  const cy     = 88;
  const stroke = 10;
  const circ   = 2 * Math.PI * radius;
  const offset = circ - (passRate / 100) * circ;

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    el.style.strokeDashoffset = circ;
    const t = setTimeout(() => {
      el.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.22,1,0.36,1)';
      el.style.strokeDashoffset = offset;
    }, 120);
    return () => clearTimeout(t);
  }, [passRate, circ, offset]);

  // Color arc based on rate
  const arcColor  = passRate >= 70 ? '#06b6d4' : passRate >= 40 ? '#7dd3fc' : '#f43f5e';
  const trackClr  = 'rgba(0,200,255,0.07)';

  return (
    <div className="glass-panel gauge-panel">
      <div className="gauge-title">PASS RATE</div>

      <div className="gauge-svg-wrap">
        <svg width="176" height="176" viewBox="0 0 176 176" aria-label={`Pass rate: ${passRate}%`}>
          {/* Decorative tick marks */}
          {[...Array(24)].map((_, i) => {
            const angle = (i * 360) / 24;
            const rad   = (angle * Math.PI) / 180;
            const x1    = cx + (radius + 14) * Math.cos(rad);
            const y1    = cy + (radius + 14) * Math.sin(rad);
            const x2    = cx + (radius + 18) * Math.cos(rad);
            const y2    = cy + (radius + 18) * Math.sin(rad);
            return (
              <line
                key={i}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="rgba(0,200,255,0.12)"
                strokeWidth={i % 6 === 0 ? 2 : 1}
              />
            );
          })}

          {/* BG track */}
          <circle
            cx={cx} cy={cy} r={radius}
            fill="none"
            stroke={trackClr}
            strokeWidth={stroke}
          />

          {/* Progress arc */}
          <circle
            ref={circleRef}
            cx={cx} cy={cy} r={radius}
            fill="none"
            stroke={arcColor}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ}
            transform={`rotate(-90 ${cx} ${cy})`}
            style={{ filter: `drop-shadow(0 0 6px ${arcColor})` }}
          />

          {/* Inner decorative ring */}
          <circle
            cx={cx} cy={cy} r={radius - 18}
            fill="none"
            stroke="rgba(0,200,255,0.06)"
            strokeWidth={1}
            strokeDasharray="4 6"
          />
        </svg>

        <div className="gauge-center-text">
          <span className="gauge-pct">{passRate}</span>
          <span className="gauge-pct-label">% PASS</span>
        </div>
      </div>

      <div className="gauge-legend-row">
        <div className="gauge-legend-item">
          <div className="gauge-legend-dot" style={{ background: '#06b6d4', boxShadow: '0 0 5px #06b6d4' }} />
          {passed} passed
        </div>
        <div className="gauge-legend-item">
          <div className="gauge-legend-dot" style={{ background: '#f43f5e', boxShadow: '0 0 5px #f43f5e' }} />
          {total - passed} failed
        </div>
      </div>
    </div>
  );
}

export default PerformanceGauge;
