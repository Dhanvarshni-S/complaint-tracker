import { useEffect, useState } from "react";
import {
  getComplaints,
  createComplaint,
  updateStatus,
  deleteComplaint,
} from "./api";
import ComplaintForm from "./components/ComplaintForm";
import StatusFilter from "./components/StatusFilter";
import ComplaintList from "./components/ComplaintList";

function App() {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadComplaints() {
    try {
      const data = await getComplaints();
      setComplaints(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadComplaints();
  }, []);

  async function handleCreate(complaint) {
    await createComplaint(complaint);
    await loadComplaints();
  }

  async function handleStatusChange(id, status) {
    try {
      await updateStatus(id, status);
      await loadComplaints();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this complaint?")) return;

    try {
      await deleteComplaint(id);
      await loadComplaints();
    } catch (err) {
      setError(err.message);
    }
  }

  const visibleComplaints =
    filter === "All"
      ? complaints
      : complaints.filter((complaint) => complaint.status === filter);

  return (
    <main>
      <h1>Complaint Tracker</h1>
      <p>Report a hostel or college problem and follow its progress.</p>

      <ComplaintForm onCreate={handleCreate} />

      <StatusFilter value={filter} onChange={setFilter} />

      {error && <p className="error" role="alert">{error}</p>}

      {loading ? (
        <p>Loading complaints...</p>
      ) : (
        <ComplaintList
          complaints={visibleComplaints}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
}

export default App;
