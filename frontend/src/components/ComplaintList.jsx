const STATUSES = ["Open", "In Progress", "Resolved"];

function ComplaintList({ complaints, onStatusChange, onDelete }) {
  if (complaints.length === 0) {
    return <p>No complaints to show.</p>;
  }

  return (
    <ul>
      {complaints.map((complaint) => (
        <li key={complaint._id}>
          <h3>{complaint.title}</h3>
          <p>{complaint.description}</p>
          <p className="details">
            {complaint.category} | {new Date(complaint.createdAt).toLocaleDateString()}
          </p>

          <div className="actions">
            <select
              aria-label={`Status of ${complaint.title}`}
              value={complaint.status}
              onChange={(event) => onStatusChange(complaint._id, event.target.value)}
            >
              {STATUSES.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>

            <button className="delete" onClick={() => onDelete(complaint._id)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ComplaintList;
