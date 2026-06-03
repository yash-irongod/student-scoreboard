// ─── Statistical helpers (inspired by Python gradebook_analyzer) ───────────

export const calcMean = (students) => {
  if (!students.length) return 0;
  return Math.round(students.reduce((s, st) => s + st.score, 0) / students.length);
};

export const calcMedian = (students) => {
  if (!students.length) return 0;
  const sorted = [...students].map((s) => s.score).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
};

export const findHighest = (students) =>
  students.reduce((best, s) => (s.score > (best?.score ?? -1) ? s : best), null);

export const findLowest = (students) =>
  students.reduce((worst, s) => (s.score < (worst?.score ?? 101) ? s : worst), null);

// ─── Pass/Fail (configurable threshold like the Python analyzer) ─────────────

export const isPass = (score, passThreshold = 40) => score >= passThreshold;

// ─── Grade tier computation — score → grade metadata ────────────────────────

export const getGrade = (score) => {
  if (score >= 95) return { grade: 'S',  label: 'SUPERIOR',  color: '#38d4ff', bg: 'rgba(56,212,255,0.10)', border: 'rgba(56,212,255,0.30)' };
  if (score >= 85) return { grade: 'A+', label: 'EXCELLENT', color: '#00c8ff', bg: 'rgba(0,200,255,0.08)',  border: 'rgba(0,200,255,0.28)' };
  if (score >= 75) return { grade: 'A',  label: 'GREAT',     color: '#0ea5e9', bg: 'rgba(14,165,233,0.08)', border: 'rgba(14,165,233,0.25)' };
  if (score >= 65) return { grade: 'B',  label: 'GOOD',      color: '#7dd3fc', bg: 'rgba(125,211,252,0.07)',border: 'rgba(125,211,252,0.22)' };
  if (score >= 55) return { grade: 'C',  label: 'AVERAGE',   color: '#93c5fd', bg: 'rgba(147,197,253,0.07)',border: 'rgba(147,197,253,0.20)' };
  if (score >= 45) return { grade: 'D',  label: 'BELOW AVG', color: '#a78bfa', bg: 'rgba(167,139,250,0.07)',border: 'rgba(167,139,250,0.20)' };
  if (score >= 40) return { grade: 'E',  label: 'PASSING',   color: '#fb923c', bg: 'rgba(251,146,60,0.07)', border: 'rgba(251,146,60,0.20)' };
  return           { grade: 'F',  label: 'FAILED',    color: '#f43f5e', bg: 'rgba(244,63,94,0.07)',  border: 'rgba(244,63,94,0.22)' };
};

// ─── CSV import (mirrors the Python analyzer's read_from_csv) ───────────────
// Accepts pasted text: "Name,Score" per line, skips headers & bad rows
export const parseCSVText = (text) => {
  const lines = text.trim().split(/\r?\n/);
  const results = [];
  for (const line of lines) {
    const parts = line.split(',');
    if (parts.length < 2) continue;
    const name = parts[0].trim().replace(/^"|"$/g, '');
    const score = parseFloat(parts[1].trim());
    if (!name || name.toLowerCase() === 'name' || isNaN(score)) continue;
    if (score < 0 || score > 100) continue;
    results.push({ name, score: Math.round(score) });
  }
  return results;
};

// Generate a consistent blue-spectrum avatar hue from a name string
export const getAvatarHue = (name) => {
  const hues = [195, 205, 215, 200, 210, 220, 190, 225];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hues[Math.abs(hash) % hues.length];
};

// Grade distribution for chart
export const GRADE_TIERS = ['S', 'A+', 'A', 'B', 'C', 'D', 'E', 'F'];

export const getGradeDistribution = (students) =>
  GRADE_TIERS.map((g) => ({
    grade: g,
    count: students.filter((s) => getGrade(s.score).grade === g).length,
    meta: getGrade(g === 'S' ? 95 : g === 'A+' ? 85 : g === 'A' ? 75 : g === 'B' ? 65 : g === 'C' ? 55 : g === 'D' ? 45 : g === 'E' ? 40 : 0),
  }));

// CSV export (with configurable pass threshold like Python analyzer)
export const exportToCSV = (students, passThreshold = 40) => {
  const sorted = [...students].sort((a, b) => b.score - a.score);
  const headers = ['Rank', 'Name', 'Score', 'Grade', 'Status', 'Median'];
  const median = calcMedian(students);
  const rows = sorted.map((s, i) => {
    const g = getGrade(s.score);
    return [i + 1, `"${s.name}"`, s.score, g.grade, isPass(s.score, passThreshold) ? 'PASS' : 'FAIL', i === 0 ? median : ''];
  });
  const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `nexus-academy-export-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
