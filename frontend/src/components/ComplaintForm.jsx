import { useState } from "react";

const CATEGORIES = ["Electrical", "Plumbing", "Internet", "Cleaning", "Other"];
const EMPTY_FORM = { title: "", description: "", category: "" };

function ComplaintForm({ onCreate }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim() || !form.description.trim() || !form.category) {
      setError("Please fill in the title, description and category.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onCreate(form);
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>New complaint</h2>

      <label>
        Title
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          maxLength={100}
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          maxLength={1000}
        />
      </label>

      <label>
        Category
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="">Choose a category</option>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>

      {error && <p className="error" role="alert">{error}</p>}

      <button type="submit" disabled={saving}>
        {saving ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}

export default ComplaintForm;
