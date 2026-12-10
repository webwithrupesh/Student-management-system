
import { toast } from "react-toastify";
import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './adduser.css';

const API_URL = "https://student-management-system-6d7t.onrender.com";

function Adduser() {

    const users = {
        name: "",
        email: "",
        address: ""
    };

    const navigate = useNavigate();

    const [user, setUser] = useState(users);

    const handleInput = (e) => {
        const { name, value } = e.target;

        setUser({ ...user, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                `${API_URL}/api/create`,
                user
            );

            console.log(response.data);
            toast.success("Student Added Successfully!");

            setTimeout(() => {
                navigate("/");
            }, 1500);

        } catch (error) {
            console.log(error);
            toast.error("Failed to add student!");
        }
    };

    return (

        <div className="add-page">

            <nav className="add-navbar">

                <Link to="/" className="add-logo">
                    <span className="add-logo-icon">S</span>
                    <h2>Student<span>Hub</span></h2>
                </Link>

                <Link to="/" className="add-back">
                    ← Back to Dashboard
                </Link>

            </nav>

            <main className="add-main">

                <div className="add-heading">

                    <p className="add-label">STUDENT MANAGEMENT</p>

                    <h1>Add New Student</h1>

                    <p>
                        Register a new student by entering their
                        details in the form below.
                    </p>

                </div>

                <div className="add-card">

                    <div className="add-card-heading">

                        <div className="add-form-icon">+</div>

                        <div>
                            <h2>Student Information</h2>
                            <p>Fill in the student details carefully.</p>
                        </div>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="add-input-group">

                            <label htmlFor="name">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                id="name"
                                value={user.name}
                                onChange={handleInput}
                                placeholder="Enter student's full name"
                                required
                            />

                        </div>

                        <div className="add-input-group">

                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                id="email"
                                value={user.email}
                                onChange={handleInput}
                                placeholder="Enter student's email address"
                                required
                            />

                        </div>

                        <div className="add-input-group">

                            <label htmlFor="address">
                                Address
                            </label>

                            <textarea
                                name="address"
                                id="address"
                                value={user.address}
                                onChange={handleInput}
                                placeholder="Enter student's complete address"
                                rows="4"
                                required
                            />

                        </div>

                        <div className="add-info">
                            <span>ℹ</span>
                            Please provide accurate student information.
                        </div>

                        <div className="add-actions">

                            <Link to="/" className="add-cancel">
                                Cancel
                            </Link>

                            <button type="submit" className="add-submit">
                                + Add Student
                            </button>

                        </div>

                    </form>

                </div>

                <footer className="add-footer">
                    © 2026 StudentHub | Student Management System
                </footer>

            </main>

        </div>

    );
}

export default Adduser;
