import "./dashboard.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PatientDashboard() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <div>
            <div className="navbar">
                <div className="nav-left">
                    <h2>Clinic Queue</h2>
                    <span className="clinic-name">Student 1 Clinic</span>
                    <span className="role">patient</span>
                </div>

                <div className="nav-right">
                    <button>Dashboard</button>
                    <button>Book Appointment</button>
                    <button>My Appointments</button>
                    <button>My Prescriptions</button>
                    <button>My Reports</button>
                    <button onClick={handleLogout} className="logout">
                        Logout
                    </button>
                </div>
            </div>

            <div className="container">
                <h2 className="title">Patient Dashboard</h2>

                <div className="card">
                    <h3>Welcome</h3>
                    <p className="desc">
                        Use the menu to book an appointment, view your appointments,
                        prescriptions, or medical reports.
                    </p>

                    <div className="btn-group">
                        <button className="primary">Book Appointment</button>
                        <button>My Appointments</button>
                        <button>My Prescriptions</button>
                        <button>My Reports</button>
                    </div>
                </div>
            </div>
        </div>
    );
}