import StudentRow from './StudentRow';

function StudentTable({ students, onScoreChange, onDelete }) {
  return (
    <div className="table-wrapper">
      <div className="table-header-bar">
        <span className="table-header-label">Student Records</span>
        <span className="table-header-count">{students.length} entries</span>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">∅</div>
          <p className="empty-state-text">No records found</p>
        </div>
      ) : (
        <table className="table" id="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Score</th>
              <th>Status</th>
              <th>Update</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, i) => (
              <StudentRow
                key={student.id}
                student={student}
                index={i}
                onScoreChange={onScoreChange}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentTable;
