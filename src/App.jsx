import { useState } from 'react';
import Header from './components/Header';
import AddStudentForm from './components/AddStudentForm';
import StudentTable from './components/StudentTable';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Vikram', score: 88 },
    { id: 2, name: 'Ananya', score: 38 },
    { id: 3, name: 'Rohan', score: 95 },
    { id: 4, name: 'Priya', score: 42 }
  ]);

  const handleAddStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score: parseInt(score, 10)
    };
    setStudents([...students, newStudent]);
  };

  const handleUpdateScore = (id, newScore) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, score: parseInt(newScore, 10) } : student
    ));
  };

  const totalStudents = students.length;
  const passedStudents = students.filter(student => student.score >= 40).length;
  const avgScore = totalStudents > 0 
    ? Math.round(students.reduce((sum, student) => sum + student.score, 0) / totalStudents)
    : 0;

  return (
    <div className="app-container">
      <Header />
      
      <AddStudentForm onAddStudent={handleAddStudent} />

      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-label">Total</span>
          <span className="stat-value">{totalStudents}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Passed</span>
          <span className="stat-value">{passedStudents}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Avg Score</span>
          <span className="stat-value">{avgScore}</span>
        </div>
      </div>

      <StudentTable students={students} onUpdateScore={handleUpdateScore} />

      <footer className="footer">
        ACADEMIC TERMINAL &middot; SECURE SESSION
      </footer>
    </div>
  );
}

export default App;
