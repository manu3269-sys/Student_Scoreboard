import { useState } from 'react';

function AddStudentForm({ onAdd, existingNames }) {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Student name is required.');
      return;
    }

    if (existingNames.some((n) => n.toLowerCase() === trimmedName.toLowerCase())) {
      setError(`"${trimmedName}" already exists.`);
      return;
    }

    const numScore = Number(score);
    if (score === '' || isNaN(numScore)) {
      setError('Please enter a valid score.');
      return;
    }
    if (numScore < 0 || numScore > 100) {
      setError('Score must be between 0 and 100.');
      return;
    }

    onAdd({ name: trimmedName, score: numScore });
    setName('');
    setScore('');
  };

  return (
    <div className="form-wrapper">
      <div className="form-header">
        <div className="form-header-dot"></div>
        <span className="form-header-label">Register Student</span>
      </div>
      <form className="form" onSubmit={handleSubmit} id="add-student-form">
        <input
          id="student-name"
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="off"
        />
        <input
          id="student-score"
          type="number"
          min="0"
          max="100"
          placeholder="Score (0-100)"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />
        <button className="form__btn" type="submit" id="add-student-btn">
          <span>+ ADD</span>
        </button>
      </form>
      {error && (
        <div className="form__error" role="alert">
          ⚠ {error}
        </div>
      )}
    </div>
  );
}

export default AddStudentForm;
