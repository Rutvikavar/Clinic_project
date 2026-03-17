import { useAuth } from "../context/AuthContext";
import AdminDashboard from "./AdminDashboard";
import PatientDashboard from "./PatientDashboard";
import DoctorDashboard from "./DoctorDashboard";
import ReceptionDashboard from "./ReceptionDashboard";

export default function Dashboard() {
    const { user } = useAuth();

    if (!user) return <h2>Please login</h2>;

    switch (user.role) {
        case "admin":
            return <AdminDashboard />;
        case "patient":
            return <PatientDashboard />;
        case "doctor":
            return <DoctorDashboard />;
        case "receptionist":
            return <ReceptionDashboard />;
        default:
            return <h2>Invalid role</h2>;
    }
}