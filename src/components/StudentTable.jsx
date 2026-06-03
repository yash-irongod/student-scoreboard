import StudentRow from './StudentRow';

const COLUMNS = [
  { key: 'rank',   label: 'RANK'   },
  { key: 'name',   label: 'NAME'   },
  { key: 'score',  label: 'SCORE'  },
  { key: 'grade',  label: 'GRADE'  },
  { key: 'status', label: 'STATUS' },
  { key: 'update', label: 'ACTIONS', sortable: false },
];

function StudentTable({ students, sortKey, sortDir, onSort, onUpdateScore, onDeleteStudent, passThreshold }) {
  const handleThClick = (key) => {
    if (key === 'rank' || key === 'update' || key === 'status') return;
    onSort(key, sortKey === key && sortDir === 'desc' ? 'asc' : 'desc');
  };

  return (
    <div className="glass-panel table-panel">
      {/* Table header bar */}
      <div className="table-header-bar">
        <span className="table-header-title">◈ STUDENT RECORDS</span>
        <span className="table-header-count">{students.length} ENTRIES</span>
      </div>

      <table className="student-table" role="grid" aria-label="Student scoreboard">
        <thead>
          <tr>
            {COLUMNS.map((col) => {
              const isActive  = sortKey === col.key;
              const sortable  = col.sortable !== false && col.key !== 'rank' && col.key !== 'status';
              return (
                <th
                  key={col.key}
                  className={isActive ? 'th-sort-active' : ''}
                  onClick={() => sortable && handleThClick(col.key)}
                  style={{ cursor: sortable ? 'pointer' : 'default' }}
                  aria-sort={isActive ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                >
                  {col.label}
                  {sortable && (
                    <span className={`th-sort-icon ${isActive ? 'active' : ''}`}>
                      {isActive ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ' ↕'}
                    </span>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan={6}>
                <div className="empty-state">
                  <span className="empty-icon" aria-hidden="true">◈</span>
                  <p className="empty-text">No records found</p>
                </div>
              </td>
            </tr>
          ) : (
            students.map((student, idx) => (
              <StudentRow
                key={student.id}
                student={student}
                rank={idx + 1}
                onUpdateScore={onUpdateScore}
                onDeleteStudent={onDeleteStudent}
                passThreshold={passThreshold}
                animDelay={idx}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
