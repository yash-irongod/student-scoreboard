import { useState } from 'react';

function StudentRow({ student, onUpdateScore }) {
  const [editScore, setEditScore] = useState(student.score);
  
  const isPass = student.score >= 40;
  const statusClass = isPass ? 'pass' : 'fail';
  const statusText = isPass ? 'PASS' : 'FAIL';

  const handleSave = () => {
    if (editScore !== '' && parseInt(editScore, 10) !== student.score) {
      onUpdateScore(student.id, editScore);
    }
  };

  return (
    <tr className={`student-row ${statusClass}`}>
      <td className="student-name">{student.name}</td>
      <td className="student-score">{student.score}</td>
      <td>
        <div className={`status-pill ${statusClass}`}>
          <div className="status-dot"></div>
          {statusText}
        </div>
      </td>
      <td>
        <div className="update-actions">
          <input 
            type="number" 
            className="score-input" 
            value={editScore}
            onChange={(e) => setEditScore(e.target.value)}
            min="0"
            max="100"
          />
          <button className="btn btn-small" onClick={handleSave}>
            SAVE
          </button>
        </div>
      </td>
    </tr>
  );
}

export default StudentRow;
