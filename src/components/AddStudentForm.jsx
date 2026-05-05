import { useState } from 'react';

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || score === '') return;
    
    onAddStudent(name, score);
    setName('');
    setScore('');
  };

  return (
    <div className="panel">
      <form className="form-container" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studentName">Student Name</label>
          <input 
            type="text" 
            id="studentName" 
            className="input-field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="studentScore">Score (0-100)</label>
          <input 
            type="number" 
            id="studentScore" 
            className="input-field"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            min="0"
            max="100"
            placeholder="0"
            required
          />
        </div>
        <button type="submit" className="btn">+ ADD</button>
      </form>
    </div>
  );
}

export default AddStudentForm;
