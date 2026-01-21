import { useNavigate } from "react-router-dom";

function ListPage({ entries, setEntries }) {
  const navigate = useNavigate();

  const handleDelete = (index) => {
    setEntries(entries.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h2>Submitted Entries</h2>

      <button onClick={() => navigate("/")}>Add New</button>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.message}</td>
              <td>
                <button onClick={() => navigate(`/edit/${index}`)}>
                  Edit
                </button>
                <button
                  style={{ backgroundColor: "red", marginTop: "5px" }}
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListPage;
