function SearchFilter({ searchTerm, onSearch, sortKey, sortDir, onSort, filterStatus, onFilter, resultCount, totalCount, passThreshold, onPassThreshold }) {
  const sorts = [
    { value: 'rank',   label: 'Sort: Rank'   },
    { value: 'name',   label: 'Sort: Name'   },
    { value: 'score',  label: 'Sort: Score'  },
    { value: 'grade',  label: 'Sort: Grade'  },
  ];

  const filters = [
    { key: 'all',  label: 'ALL'  },
    { key: 'pass', label: 'PASS' },
    { key: 'fail', label: 'FAIL' },
  ];

  const handleSortChange = (e) => {
    const val = e.target.value;
    if (val === sortKey) {
      onSort(val, sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      onSort(val, 'desc');
    }
  };

  return (
    <div className="glass-panel search-filter-panel">
      {/* Search */}
      <div className="search-wrap">
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input
          id="student-search"
          type="text"
          className="search-input"
          placeholder="Search students…"
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          aria-label="Search students"
        />
        {searchTerm && (
          <button
            className="search-clear"
            onClick={() => onSearch('')}
            aria-label="Clear search"
          >✕</button>
        )}
      </div>

      {/* Filter pills */}
      <div className="filter-pills" role="group" aria-label="Filter by status">
        {filters.map((f) => (
          <button
            key={f.key}
            className={`filter-pill ${filterStatus === f.key ? `active-${f.key}` : ''}`}
            onClick={() => onFilter(f.key)}
            aria-pressed={filterStatus === f.key}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Sort */}
      <select
        className="sort-select"
        value={sortKey}
        onChange={handleSortChange}
        aria-label="Sort students"
      >
        {sorts.map((s) => (
          <option key={s.value} value={s.value} style={{ background: '#071828' }}>
            {s.label} {sortKey === s.value ? (sortDir === 'asc' ? '↑' : '↓') : ''}
          </option>
        ))}
      </select>

      {/* Pass threshold (from Python analyzer concept) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--text-3)', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>
          PASS ≥
        </span>
        <input
          type="number"
          min="1" max="99"
          value={passThreshold}
          onChange={(e) => onPassThreshold(Number(e.target.value))}
          aria-label="Pass threshold"
          style={{
            width: '46px',
            padding: '0.3rem 0.4rem',
            background: 'rgba(0,0,0,0.3)',
            border: '1px solid rgba(0,200,255,0.12)',
            borderRadius: 'var(--r-sm)',
            color: 'var(--holo)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            fontWeight: '700',
            textAlign: 'center',
            outline: 'none',
          }}
        />
      </div>

      {/* Results count */}
      <div className="results-count" aria-live="polite" aria-label="Results count">
        {resultCount === totalCount
          ? `${totalCount} records`
          : `${resultCount} / ${totalCount} records`}
      </div>
    </div>
  );
}

export default SearchFilter;
