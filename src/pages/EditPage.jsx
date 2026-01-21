import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function EditPage({ entries, setEntries }) {
  const { index } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(entries[index]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = () => {
    const updated = [...entries];
    updated[index] = form;
    setEntries(updated);
    navigate("/list");
  };

  return (
    <div className="container">
      <h2>Edit Entry</h2>

      <input name="name" value={form.name} onChange={handleChange} />
      <input name="email" value={form.email} onChange={handleChange} />
      <textarea name="message" value={form.message} onChange={handleChange} />

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default EditPage;
