import { useState } from 'react';
import './App.css';

import Header from './components/Header';
import AddStudentForm from './components/AddStudentForm';
import StudentTable from './components/StudentTable';

const INITIAL_STUDENTS = [
  { id: 1, name: 'Aarav Sharma', score: 88 },
  { id: 2, name: 'Priya Patel', score: 35 },
  { id: 3, name: 'Rohan Gupta', score: 72 },
  { id: 4, name: 'Sneha Reddy', score: 95 },
  { id: 5, name: 'Karan Singh', score: 28 },
  { id: 6, name: 'Ananya Iyer', score: 61 },
];

function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);

  const handleAddStudent = ({ name, score }) => {
    setStudents((prev) => [...prev, { id: Date.now(), name, score }]);
  };

  const handleScoreChange = (id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore } : s))
    );
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const totalStudents = students.length;
  const passCount = students.filter((s) => s.score >= 40).length;
  const failCount = totalStudents - passCount;
  const avgScore =
    totalStudents > 0
      ? Math.round(
          students.reduce((sum, s) => sum + (Number(s.score) || 0), 0) /
            totalStudents
        )
      : 0;

  const existingNames = students.map((s) => s.name);

  return (
    <div className="app">
      <Header />

      <AddStudentForm onAdd={handleAddStudent} existingNames={existingNames} />

      {/* Stats Strip */}
      <div className="stats-strip">
        <div className="stat-cell">
          <div className="stat-label">Total</div>
          <div className="stat-value">{totalStudents}</div>
        </div>
        <div className="stat-cell">
          <div className="stat-label">Passed</div>
          <div className="stat-value stat-value--pass">{passCount}</div>
        </div>
        <div className="stat-cell">
          <div className="stat-label">Failed</div>
          <div className="stat-value stat-value--fail">{failCount}</div>
        </div>
        <div className="stat-cell">
          <div className="stat-label">Avg Score</div>
          <div className="stat-value stat-value--gold">{avgScore}</div>
        </div>
      </div>

      <StudentTable
        students={students}
        onScoreChange={handleScoreChange}
        onDelete={handleDelete}
      />

      <footer className="footer">
        ACADEMIC TERMINAL · SECURE SESSION
      </footer>
    </div>
  );
}

export default App;
