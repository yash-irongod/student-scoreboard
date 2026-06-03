import { useState, useMemo, useRef } from 'react';
import './index.css';

import { useLocalStorage } from './hooks/useLocalStorage';
import { useToast }        from './hooks/useToast';
import { exportToCSV, isPass } from './utils/grades';

import Header           from './components/Header';
import StatCards        from './components/StatCards';
import PerformanceGauge from './components/PerformanceGauge';
import PerformanceChart from './components/PerformanceChart';
import SearchFilter     from './components/SearchFilter';
import StudentTable     from './components/StudentTable';
import AddStudentForm   from './components/AddStudentForm';
import Footer           from './components/Footer';
import ToastContainer   from './components/Toast';

/* ── Default seed data ─────────────────────────────────────────────────────── */
const SEED = [
  { id: 1,  name: 'Vikram Nair',      score: 88 },
  { id: 2,  name: 'Ananya Sharma',    score: 34 },
  { id: 3,  name: 'Rohan Mehta',      score: 97 },
  { id: 4,  name: 'Priya Kapoor',     score: 62 },
  { id: 5,  name: 'Arjun Singh',      score: 74 },
  { id: 6,  name: 'Divya Iyer',       score: 51 },
  { id: 7,  name: 'Kabir Deshmukh',   score: 85 },
  { id: 8,  name: 'Meera Joshi',      score: 43 },
  { id: 9,  name: 'Aditya Rao',       score: 79 },
  { id: 10, name: 'Sara Fernandes',   score: 56 },
  { id: 11, name: 'Dev Malhotra',     score: 91 },
  { id: 12, name: 'Isha Chatterjee',  score: 67 },
];

function App() {
  /* ── Persistent state ──────────────────────────────────────────────────── */
  const [students,       setStudents]       = useLocalStorage('nexus-students-v3',       SEED);
  const [passThreshold,  setPassThreshold]  = useLocalStorage('nexus-pass-threshold-v3', 40);

  /* ── UI state ──────────────────────────────────────────────────────────── */
  const [searchTerm,   setSearchTerm]   = useState('');
  const [sortKey,      setSortKey]      = useState('rank');
  const [sortDir,      setSortDir]      = useState('desc');
  const [filterStatus, setFilterStatus] = useState('all');

  /* ── Session counter (inspired by Python analyzer's session tracking) ── */
  const sessionAdded = useRef(0);

  /* ── Toast ─────────────────────────────────────────────────────────────── */
  const { toasts, addToast, removeToast } = useToast();

  /* ── Handlers ──────────────────────────────────────────────────────────── */
  const handleAddStudent = (name, score) => {
    const newStudent = { id: Date.now(), name, score };
    setStudents((prev) => [...prev, newStudent]);
    sessionAdded.current += 1;
    addToast(`✓  ${name} added with score ${score}`, 'success');
  };

  const handleImportCSV = (rows) => {
    const existing = new Set(students.map((s) => s.name.toLowerCase()));
    const fresh    = rows.filter((r) => !existing.has(r.name.toLowerCase()));
    const dupes    = rows.length - fresh.length;

    if (!fresh.length) {
      addToast('All imported names already exist — no records added.', 'warning');
      return;
    }

    const newStudents = fresh.map((r) => ({ id: Date.now() + Math.random(), ...r }));
    setStudents((prev) => [...prev, ...newStudents]);
    sessionAdded.current += fresh.length;

    const msg = dupes > 0
      ? `Imported ${fresh.length} records (${dupes} duplicate${dupes > 1 ? 's' : ''} skipped)`
      : `Imported ${fresh.length} records successfully`;
    addToast(msg, 'success');
  };

  const handleUpdateScore = (id, newScore) => {
    const student = students.find((s) => s.id === id);
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore } : s))
    );
    addToast(`Score updated → ${newScore} for ${student?.name ?? 'student'}`, 'info');
  };

  const handleDeleteStudent = (id, name) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    addToast(`${name} removed from records`, 'error');
  };

  const handleSort = (key, dir) => {
    setSortKey(key);
    setSortDir(dir);
  };

  const handleExport = () => {
    if (!students.length) { addToast('No records to export.', 'warning'); return; }
    exportToCSV(students, passThreshold);
    addToast(`Exported ${students.length} records as CSV`, 'success');
  };

  /* ── Derived / sorted / filtered list ─────────────────────────────────── */
  const processedStudents = useMemo(() => {
    // 1. Sort by score desc first to establish rank (like Python's find_max_score)
    const ranked = [...students].sort((a, b) => b.score - a.score);

    // 2. Apply search
    const searched = ranked.filter((s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // 3. Apply pass/fail filter
    const filtered = searched.filter((s) => {
      if (filterStatus === 'pass') return isPass(s.score, passThreshold);
      if (filterStatus === 'fail') return !isPass(s.score, passThreshold);
      return true;
    });

    // 4. Re-sort if user chose a different key
    if (sortKey === 'rank' || sortKey === 'score') {
      return sortDir === 'asc'
        ? [...filtered].sort((a, b) => a.score - b.score)
        : filtered; // already sorted desc
    }
    if (sortKey === 'name') {
      return [...filtered].sort((a, b) =>
        sortDir === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      );
    }
    if (sortKey === 'grade') {
      return [...filtered].sort((a, b) =>
        sortDir === 'asc' ? a.score - b.score : b.score - a.score
      );
    }
    return filtered;
  }, [students, searchTerm, filterStatus, sortKey, sortDir, passThreshold]);

  /* ── Render ────────────────────────────────────────────────────────────── */
  return (
    <>
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <div className="app-wrapper">
        {/* ── Header ── */}
        <Header studentCount={students.length} onExport={handleExport} />

        {/* ── KPI Stat Cards ── */}
        <StatCards students={students} passThreshold={passThreshold} />

        {/* ── Analytics Row: Gauge + Grade Chart ── */}
        {students.length > 0 && (
          <div className="analytics-row">
            <PerformanceGauge students={students} passThreshold={passThreshold} />
            <PerformanceChart students={students} />
          </div>
        )}

        {/* ── Search / Filter / Sort Bar ── */}
        <SearchFilter
          searchTerm={searchTerm}       onSearch={setSearchTerm}
          sortKey={sortKey}             sortDir={sortDir}          onSort={handleSort}
          filterStatus={filterStatus}   onFilter={setFilterStatus}
          resultCount={processedStudents.length}
          totalCount={students.length}
          passThreshold={passThreshold} onPassThreshold={setPassThreshold}
        />

        {/* ── Student Table ── */}
        <StudentTable
          students={processedStudents}
          sortKey={sortKey}
          sortDir={sortDir}
          onSort={handleSort}
          onUpdateScore={handleUpdateScore}
          onDeleteStudent={handleDeleteStudent}
          passThreshold={passThreshold}
        />

        {/* ── Add / Import Form ── */}
        <AddStudentForm
          onAddStudent={handleAddStudent}
          onImportCSV={handleImportCSV}
          existingNames={students.map((s) => s.name)}
        />

        {/* ── Footer ── */}
        <Footer
          studentCount={students.length}
          sessionAdded={sessionAdded.current}
        />
      </div>
    </>
  );
}

export default App;
