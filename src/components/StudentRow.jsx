import { useState } from 'react';

function StudentRow({ student, index, onScoreChange, onDelete }) {
  const isPassing = student.score >= 40;
  const [localScore, setLocalScore] = useState(student.score);

  const handleSave = () => {
    const num = Number(localScore);
    if (!isNaN(num) && num >= 0 && num <= 100) {
      onScoreChange(student.id, num);
    }
  };

  // Sync local score when prop changes (from add)
  if (localScore !== student.score && localScore === '') {
    setLocalScore(student.score);
  }

  return (
    <tr className={isPassing ? 'row--pass' : 'row--fail'}>
      <td>
        <span className="student-name">{student.name}</span>
      </td>
      <td>
        <span className="score-display">{student.score}</span>
      </td>
      <td>
        <span className={`badge ${isPassing ? 'badge--pass' : 'badge--fail'}`}>
          {isPassing ? 'PASS' : 'FAIL'}
        </span>
      </td>
      <td>
        <div className="update-cell">
          <input
            id={`score-input-${student.id}`}
            type="number"
            min="0"
            max="100"
            value={localScore}
            onChange={(e) => setLocalScore(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
          <button onClick={handleSave}>SAVE</button>
        </div>
      </td>
      <td>
        <button
          id={`delete-btn-${student.id}`}
          className="delete-btn"
          onClick={() => onDelete(student.id)}
          aria-label={`Delete ${student.name}`}
        >
          DEL
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;
