import "./users.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Users() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "Patient",
        phone: ""
    });

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!user?.clinicId) return;

                const res = await fetch(
                    `https://cmsback.sampaarsh.cloud/clinics/${user.clinicId}/users`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await res.json();
                if (res.ok) {
                    setUsers(data || []);
                } else {
                    console.error("Failed to fetch users:", data);
                }
            } catch (err) {
                console.error("Error fetching users:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [user?.clinicId]);

    const handleAddUser = async () => {
        if (!form.name || !form.email || !form.password) {
            alert("Please fill required fields");
            return;
        }

        const token = localStorage.getItem("token");
        const userStr = localStorage.getItem("user");
        const authUser = userStr ? JSON.parse(userStr) : null;

        if (!token) {
            alert("Not authenticated. Please login again.");
            return;
        }

        if (!authUser || !authUser.clinicId) {
            alert("Clinic information missing. Please logout and login again.");
            return;
        }

        try {
            const res = await fetch("https://cmsback.sampaarsh.cloud/admin/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: form.name.trim(),
                    email: form.email.trim().toLowerCase(),
                    password: form.password,
                    role: form.role.toLowerCase(),
                    phone: form.phone?.trim() || "",
                    clinicId: authUser.clinicId
                })
            });

            const data = await res.json();
            console.log("API REQUEST:", {
                name: form.name.trim(),
                email: form.email.trim().toLowerCase(),
                password: form.password,
                role: form.role.toLowerCase(),
                phone: form.phone?.trim() || "",
                clinicId: authUser.clinicId
            });
            console.log("API RESPONSE:", data);

            if (!res.ok) {
                console.error("API ERROR:", data);
                alert(data.message || data.error || JSON.stringify(data) || "User creation failed");
                return;
            }

            alert("User created successfully ✅");

            // Refresh users list
            const res2 = await fetch(
                `https://cmsback.sampaarsh.cloud/clinics/${authUser.clinicId}/users`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            const data2 = await res2.json();
            if (res2.ok) {
                setUsers(data2 || []);
            }

            setForm({
                name: "",
                email: "",
                password: "",
                role: "Patient",
                phone: ""
            });

        } catch (err) {
            console.error(err);
            alert("Server error");
        }
    };

    return (
        <div className="users-page">
            <h2 className="title">Clinic Users</h2>

            <div className="card">
                <h3>Add User</h3>
                <p className="desc">
                    Create receptionist, doctor, or patient
                </p>

                <div className="grid">
                    <input
                        placeholder="Full Name"
                        value={form.name}
                        onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                        }
                    />

                    <input
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                        }
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) =>
                            setForm({ ...form, password: e.target.value })
                        }
                    />

                    <select
                        value={form.role}
                        onChange={(e) =>
                            setForm({ ...form, role: e.target.value })
                        }
                    >
                        <option>Patient</option>
                        <option>Doctor</option>
                        <option>Receptionist</option>
                    </select>

                    <input
                        placeholder="Phone (optional)"
                        value={form.phone}
                        onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                        }
                    />
                </div>

                <button className="add-btn" onClick={handleAddUser}>
                    + Add User
                </button>
            </div>

            <div className="card">
                <h3>Users List</h3>

                {loading ? (
                    <p>Loading users...</p>
                ) : users.length === 0 ? (
                    <p>No users found</p>
                ) : (
                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Phone</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((u, index) => (
                            <tr key={index}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td>
                                    <span className={`badge ${u.role.toLowerCase()}`}>
                                        {u.role}
                                    </span>
                                </td>
                                <td>{u.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                )}
            </div>

            <button
                onClick={() => navigate("/dashboard")}
                className="dash-btn"
            >
                Dashboard
            </button>
        </div>
    );
}