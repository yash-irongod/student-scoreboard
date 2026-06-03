import { useState } from 'react';
import { parseCSVText } from '../utils/grades';

function AddStudentForm({ onAddStudent, onImportCSV, existingNames }) {
  const [open, setOpen]         = useState(true);
  const [name, setName]         = useState('');
  const [score, setScore]       = useState('');
  const [error, setError]       = useState('');
  const [mode, setMode]         = useState('single'); // 'single' | 'csv'
  const [csvText, setCsvText]   = useState('');
  const [csvError, setCsvError] = useState('');

  /* ── Single add ── */
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) { setError('Name cannot be empty.'); return; }
    if (trimmed.length < 2) { setError('Name must be at least 2 characters.'); return; }
    const sc = parseInt(score, 10);
    if (isNaN(sc) || sc < 0 || sc > 100) { setError('Score must be between 0 and 100.'); return; }
    if (existingNames.map((n) => n.toLowerCase()).includes(trimmed.toLowerCase())) {
      setError(`"${trimmed}" already exists. Update their score instead.`);
      return;
    }
    onAddStudent(trimmed, sc);
    setName('');
    setScore('');
    setError('');
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') handleSubmit(e);
  };

  /* ── CSV Import ── */
  const handleImport = () => {
    if (!csvText.trim()) { setCsvError('Paste CSV data first.'); return; }
    const rows = parseCSVText(csvText);
    if (!rows.length) { setCsvError('No valid rows found. Format: Name,Score (one per line)'); return; }
    onImportCSV(rows);
    setCsvText('');
    setCsvError('');
  };

  return (
    <div className="glass-panel form-panel">
      {/* Header toggle */}
      <div
        className={`form-panel-header ${open ? 'open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onKeyDown={(e) => e.key === 'Enter' && setOpen((v) => !v)}
      >
        <div className="form-panel-label">
          <span className="form-panel-label-icon">＋</span>
          ADD / IMPORT STUDENTS
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {open && (
            <div style={{ display: 'flex', gap: '0.3rem' }}>
              {['single', 'csv'].map((m) => (
                <button
                  key={m}
                  onClick={(e) => { e.stopPropagation(); setMode(m); setError(''); setCsvError(''); }}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    fontWeight: '700',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '0.2rem 0.55rem',
                    borderRadius: 'var(--r-sm)',
                    border: `1px solid ${mode === m ? 'var(--holo)' : 'rgba(0,200,255,0.12)'}`,
                    background: mode === m ? 'rgba(0,200,255,0.1)' : 'transparent',
                    color: mode === m ? 'var(--holo-bright)' : 'var(--text-3)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {m === 'single' ? 'Manual' : 'CSV Import'}
                </button>
              ))}
            </div>
          )}
          <span className={`form-toggle-icon ${open ? 'open' : ''}`}>▼</span>
        </div>
      </div>

      {/* Collapsible body */}
      <div className={`form-body ${open ? 'open' : ''}`}>
        {mode === 'single' ? (
          <form className="form-inner" onSubmit={handleSubmit} onKeyDown={handleKeyDown} noValidate>
            <div className="form-group">
              <label htmlFor="studentName" className="form-label">Student Name</label>
              <input
                id="studentName"
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => { setName(e.target.value); setError(''); }}
                placeholder="e.g. Vikram Nair"
                autoComplete="off"
              />
            </div>

            <div className="form-group" style={{ maxWidth: '140px' }}>
              <label htmlFor="studentScore" className="form-label">Score (0 – 100)</label>
              <input
                id="studentScore"
                type="number"
                className="form-input"
                value={score}
                onChange={(e) => { setScore(e.target.value); setError(''); }}
                placeholder="0"
                min="0"
                max="100"
              />
            </div>

            <button type="submit" className="btn-add-student">
              ＋ ADD STUDENT
            </button>

            <div style={{ alignSelf: 'flex-end', fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'var(--text-3)', whiteSpace: 'nowrap' }}>
              Ctrl+Enter to submit
            </div>
          </form>
        ) : (
          <div className="form-inner" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
            <label className="form-label">Paste CSV (Name,Score — one per line)</label>
            <textarea
              className="form-input"
              value={csvText}
              onChange={(e) => { setCsvText(e.target.value); setCsvError(''); }}
              placeholder={'Vikram,88\nAnanya,72\nRohan,95\nPriya,43'}
              rows={5}
              style={{ resize: 'vertical', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', lineHeight: '1.6' }}
            />
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginTop: '0.25rem' }}>
              <button className="btn-add-student" onClick={handleImport}>
                ↑ IMPORT RECORDS
              </button>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-3)' }}>
                Skips duplicates · headers auto-detected
              </span>
            </div>
            {csvError && <div className="form-error">{csvError}</div>}
          </div>
        )}

        {error && mode === 'single' && (
          <div className="form-error">{error}</div>
        )}
      </div>
    </div>
  );
}

export default AddStudentForm;
