function StatusFilter({ value, onChange }) {
  return (
    <label>
      Show complaints
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option>All</option>
        <option>Open</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>
    </label>
  );
}

export default StatusFilter;
