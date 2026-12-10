
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import axios from "axios";
import "./user.css";

function User() {
  const [user, setUser] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/alluser")
      .then((response) => {
        console.log(response.data);
        setUser(response.data.users);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

const handleDelete = async (id) => {
  try {
    await axios.delete(`http://localhost:3000/api/delete/${id}`);

    const updateUser = user.filter((item) => item._id !== id);
    setUser(updateUser);

    toast.success("Student Deleted Successfully!");

  } catch (error) {
    console.log(error);
    toast.error("Failed to Delete Student!");
  }
};

  return (
    <div className="dashboard">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">S</span>
          <h2>Student<span>Hub</span></h2>
        </div>

        <div className="nav-text">
          Student Management System
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">

        <div className="welcome-section">
          <div>
            <p className="welcome-label">ADMIN DASHBOARD</p>
            <h1>Welcome to Student Management System</h1>
            <p className="subtitle">
              Manage your student records easily and efficiently.
            </p>
          </div>

          <Link to="/add" className="add-btn">
            <span>+</span> Add New Student
          </Link>
        </div>

        {/* Statistics */}
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">👨‍🎓</div>
            <div>
              <p>Total Students</p>
              <h2>{user.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">📚</div>
            <div>
              <p>Student Records</p>
              <h2>{user.length}</h2>
            </div>
          </div>
        </div>

        {/* Student Table */}
        <section className="table-section">

          <div className="table-heading">
            <div>
              <h2>Student Records</h2>
              <p>View and manage all registered students.</p>
            </div>

            <span className="total-badge">
              {user.length} Students
            </span>
          </div>

          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student Name</th>
                  <th>Email Address</th>
                  <th>Address</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {user.length > 0 ? (
                  user.map((item, idx) => (
                    <tr key={item._id}>
                      <td>{idx + 1}</td>

                      <td>
                        <div className="student-name">
                          <span className="avatar">
                            {item.name?.charAt(0).toUpperCase()}
                          </span>
                          {item.name}
                        </div>
                      </td>

                      <td>{item.email}</td>
                      <td>{item.address}</td>

                      <td>
                        <div className="action-buttons">
                          <Link
                            to={`/update/${item._id}`}
                            className="edit-btn"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() => handleDelete(item._id)}
                            className="delete-btn"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="empty-message">
                      No students found. Click Add New Student to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>

        <footer>
          © 2026 StudentHub | Student Management System
        </footer>

      </main>
    </div>
  );
}

export default User;
