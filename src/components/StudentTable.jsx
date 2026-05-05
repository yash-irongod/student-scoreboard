import StudentRow from './StudentRow';

function StudentTable({ students, onUpdateScore }) {
  return (
    <div className="table-container">
      <div className="table-header-panel">
        <span className="table-title">STUDENT RECORDS</span>
        <span className="table-count">{students.length} entries</span>
      </div>
      <table className="student-table">
        <thead>
          <tr>
            <th>NAME</th>
            <th>SCORE</th>
            <th>STATUS</th>
            <th>UPDATE</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <StudentRow 
              key={student.id} 
              student={student} 
              onUpdateScore={onUpdateScore} 
            />
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center', opacity: 0.5, padding: '2rem' }}>
                NO RECORDS FOUND
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
