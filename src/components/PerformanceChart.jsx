import { useEffect, useRef } from 'react';
import { getGrade, getGradeDistribution } from '../utils/grades';

function PerformanceChart({ students }) {
  const barRefs = useRef([]);
  const distribution = getGradeDistribution(students);
  const maxCount = Math.max(...distribution.map((d) => d.count), 1);

  useEffect(() => {
    barRefs.current.forEach((el, i) => {
      if (!el) return;
      el.style.width = '0%';
      const pct = distribution[i]
        ? Math.max((distribution[i].count / maxCount) * 100, distribution[i].count > 0 ? 5 : 0)
        : 0;
      const t = setTimeout(() => {
        el.style.transition = `width ${0.6 + i * 0.08}s cubic-bezier(0.22,1,0.36,1)`;
        el.style.width = `${pct}%`;
      }, 150 + i * 60);
      return () => clearTimeout(t);
    });
  }, [students.length]);

  return (
    <div className="glass-panel chart-panel">
      <div className="chart-title">GRADE DISTRIBUTION</div>
      <div className="chart-bars">
        {distribution.map((item, i) => (
          <div key={item.grade} className="chart-bar-row">
            <span
              className="chart-bar-grade"
              style={{ color: item.meta.color }}
            >
              {item.grade}
            </span>

            <div className="chart-bar-track">
              <div
                ref={(el) => (barRefs.current[i] = el)}
                className="chart-bar-fill"
                style={{
                  background: item.count > 0
                    ? `linear-gradient(90deg, ${item.meta.color}cc, ${item.meta.color})`
                    : 'transparent',
                  color: item.meta.color,
                  width: '0%',
                }}
                aria-label={`${item.grade}: ${item.count} students`}
              />
            </div>

            <span className="chart-bar-count">
              {item.count > 0 ? item.count : '—'}
            </span>
          </div>
        ))}
      </div>

      {/* Legend pills */}
      <div className="chart-legend">
        {distribution.map((item) => (
          item.count > 0 && (
            <span
              key={item.grade}
              className="chart-legend-pill"
              style={{
                borderColor: item.meta.border,
                background: item.meta.bg,
                color: item.meta.color,
              }}
            >
              {item.grade} · {item.meta.label}
            </span>
          )
        ))}
      </div>
    </div>
  );
}

export default PerformanceChart;
