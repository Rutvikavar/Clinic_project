import { useAuth } from "../context/AuthContext";

export default function ReceptionDashboard() {
    const { user } = useAuth();

    return (
        <div className="container">
            <h2 className="title">Reception Dashboard</h2>

            <div className="card">
                <h3>Welcome {user.name}</h3>
                <p>Clinic: {user.clinicName}</p>

                <button className="primary">View Queue</button>
            </div>
        </div>
    );
}