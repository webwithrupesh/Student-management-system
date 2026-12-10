
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./update.css";

const API_URL = "https://student-management-system-6d7t.onrender.com";

function Update() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: "",
        address: ""
    });

    // Get User Data
    useEffect(() => {

        axios.get(`${API_URL}/api/getUserbyId/${id}`)
            .then((response) => {
                setUser(response.data.user);
            })
            .catch((err) => {
                console.log(err);
                toast.error("Failed to fetch student details!");
            });

    }, [id]);

    // Handle Input
    const handleInput = (e) => {

        const { name, value } = e.target;

        setUser({
            ...user,
            [name]: value
        });

    };

    // Handle Update
    const handleUpdate = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.put(
                `${API_URL}/api/update/${id}`,
                user
            );

            console.log(response.data);

            toast.success("Student updated Successfully!");

            setTimeout(() => {
                navigate("/");
            }, 1500);

        } catch (error) {
            console.log(error);
            toast.error("Failed to update student!");
        }

    };

    return (

        <div className="update-page">

            <nav className="update-navbar">

                <Link to="/" className="update-logo">
                    <span className="update-logo-icon">S</span>
                    <h2>Student<span>Hub</span></h2>
                </Link>

                <Link to="/" className="back-home">
                    ← Back to Dashboard
                </Link>

            </nav>

            <main className="update-main">

                <div className="update-heading">
                    <p className="update-label">STUDENT MANAGEMENT</p>

                    <h1>Update Student Details</h1>

                    <p>
                        Edit and update student information easily.
                        Make sure all details are correct.
                    </p>
                </div>

                <div className="update-card">

                    <div className="form-title">

                        <div className="form-icon">✎</div>

                        <div>
                            <h2>Edit Student</h2>
                            <p>Update your student information below.</p>
                        </div>

                    </div>

                    <form onSubmit={handleUpdate}>

                        <div className="update-input-group">

                            <label htmlFor="name">Full Name</label>

                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={user.name}
                                onChange={handleInput}
                                placeholder="Enter student's full name"
                                required
                            />

                        </div>

                        <div className="update-input-group">

                            <label htmlFor="email">Email Address</label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={user.email}
                                onChange={handleInput}
                                placeholder="Enter student's email"
                                required
                            />

                        </div>

                        <div className="update-input-group">

                            <label htmlFor="address">Address</label>

                            <textarea
                                id="address"
                                name="address"
                                value={user.address}
                                onChange={handleInput}
                                placeholder="Enter student's complete address"
                                rows="4"
                                required
                            />

                        </div>

                        <div className="update-info">
                            <span>ℹ</span>
                            Please verify all student details before saving.
                        </div>

                        <div className="update-actions">

                            <Link to="/" className="cancel-btn">
                                Cancel
                            </Link>

                            <button type="submit" className="save-btn">
                                ✓ Save Changes
                            </button>

                        </div>

                    </form>

                </div>

                <footer className="update-footer">
                    © 2026 StudentHub | Student Management System
                </footer>

            </main>

        </div>

    );
}

export default Update;
