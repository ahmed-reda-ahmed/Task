import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard({ data, setData }) {
  const navigate = useNavigate();

  const handleDelete = (id) => {
    const newData = data.filter((user) => user.id !== id);
    setData(newData);
  };

  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>
      <button className="btn btn-success mb-3" onClick={() => navigate("/add")}>
        + Add New User
      </button>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.address}</td>
              <td>
                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() => navigate(`/edit/${user.id}`)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(user.id)}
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