import "./dashboard.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

export default function AdminDashboard() {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const [clinicData, setClinicData] = useState(null);

    useEffect(() => {
        const fetchClinicData = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch(
                    `https://cmsback.sampaarsh.cloud/clinics/${user?.clinicId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
                const data = await res.json();
                if (res.ok) {
                    setClinicData(data);
                }
            } catch (err) {
                console.error("Error fetching clinic data:", err);
            }
        };

        if (user?.clinicId) {
            fetchClinicData();
        }
    }, [user?.clinicId]);

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    if (!user) {
        return <div className="container"><p>Loading...</p></div>;
    }

    return (
        <div>
            <div className="navbar">
                <div className="nav-left">
                    <h2>Clinic Queue</h2>
                    <span className="clinic-name">{clinicData?.name || user?.clinicName || "Clinic"}</span>
                    <span className="role">{user?.role || "user"}</span>
                </div>

                <div className="nav-right">
                    <button onClick={() => navigate("/dashboard")}>My Clinic</button>
                    <button onClick={() => navigate("/users")}>Users</button>
                    <button onClick={handleLogout} className="logout">
                        Logout
                    </button>
                </div>
            </div>

            <div className="container">
                
                <h2 className="title">My Clinic</h2>

                <div className="card">
                    <h3>{clinicData?.name || user?.clinicName || "Clinic"}</h3>

                    <p>
                        <strong>Clinic code:</strong>{" "}
                        <span className="code">{clinicData?.code || user?.clinicCode || "N/A"}</span>
                    </p>

                    <p className="desc">
                        Share this code with patients, doctors, and receptionists.
                    </p>

                    <p>Users: {clinicData?.usersCount || 0} · Appointments: {clinicData?.appointmentsCount || 0}</p>
                </div>
            </div>
        </div>
    );
}