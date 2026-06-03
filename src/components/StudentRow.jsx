import { useState, useRef, useEffect } from 'react';
import { getGrade, isPass, getAvatarHue } from '../utils/grades';

function StudentRow({ student, rank, onUpdateScore, onDeleteStudent, passThreshold, animDelay }) {
  const [editScore, setEditScore] = useState(student.score);
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef(null);

  const grade    = getGrade(student.score);
  const pass     = isPass(student.score, passThreshold);
  const hue      = getAvatarHue(student.name);
  const initials = student.name.split(' ').map((w) => w[0]?.toUpperCase() ?? '').join('').slice(0, 2);

  // Focus input when entering edit mode
  useEffect(() => {
    if (isEditing && inputRef.current) inputRef.current.focus();
  }, [isEditing]);

  const handleSave = () => {
    const parsed = parseInt(editScore, 10);
    if (!isNaN(parsed) && parsed >= 0 && parsed <= 100 && parsed !== student.score) {
      onUpdateScore(student.id, parsed);
    } else {
      setEditScore(student.score); // revert
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') { setEditScore(student.score); setIsEditing(false); }
  };

  const rankClass = rank === 1 ? 'rank-1' : rank === 2 ? 'rank-2' : rank === 3 ? 'rank-3' : '';
  const rankLabel = rank <= 3 ? `${rank}` : `${rank}`;

  return (
    <tr
      className="student-row"
      style={{ animationDelay: `${animDelay * 0.04}s` }}
    >
      {/* Rank */}
      <td className="td-rank">
        <div className={`rank-badge ${rankClass}`} title={`Rank #${rank}`}>
          {rankLabel}
        </div>
      </td>

      {/* Name + Avatar */}
      <td className="td-name">
        <div className="name-cell">
          <div
            className="student-avatar"
            style={{
              background: `linear-gradient(135deg, hsl(${hue},60%,30%), hsl(${hue},70%,45%))`,
              boxShadow: `0 0 10px hsl(${hue},70%,40%,0.3)`,
            }}
            aria-hidden="true"
          >
            {initials}
          </div>
          <span className="student-name-text">{student.name}</span>
        </div>
      </td>

      {/* Score + Bar */}
      <td className="td-score">
        <div className="score-cell">
          <span className="score-num">{student.score}</span>
          <div className="score-bar-track">
            <div
              className="score-bar-fill"
              style={{
                width: `${student.score}%`,
                background: `linear-gradient(90deg, ${grade.color}88, ${grade.color})`,
                boxShadow: `0 0 6px ${grade.color}66`,
              }}
            />
          </div>
        </div>
      </td>

      {/* Grade badge */}
      <td className="td-grade">
        <span
          className="grade-badge"
          title={grade.label}
          style={{ color: grade.color, background: grade.bg, borderColor: grade.border }}
        >
          {grade.grade}
        </span>
      </td>

      {/* Status pill */}
      <td className="td-status">
        <span className={`status-pill ${pass ? 'pill-pass' : 'pill-fail'}`}>
          <span className={`s-dot ${pass ? 'pass' : 'fail'}`} />
          {pass ? 'PASS' : 'FAIL'}
        </span>
      </td>

      {/* Actions */}
      <td className="td-actions">
        <div className="actions-cell">
          {isEditing ? (
            <>
              <input
                ref={inputRef}
                type="number"
                className="score-edit-input"
                value={editScore}
                min={0} max={100}
                onChange={(e) => setEditScore(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={handleSave}
                aria-label={`Edit score for ${student.name}`}
              />
              <button className="btn-save" onClick={handleSave} aria-label="Save score">✓ SAVE</button>
            </>
          ) : (
            <button
              className="btn-save"
              onClick={() => setIsEditing(true)}
              aria-label={`Edit score for ${student.name}`}
            >
              ✎ EDIT
            </button>
          )}
          <button
            className="btn-delete"
            onClick={() => onDeleteStudent(student.id, student.name)}
            aria-label={`Delete ${student.name}`}
            title="Delete student"
          >
            ✕
          </button>
        </div>
      </td>
    </tr>
  );
}

export default StudentRow;
