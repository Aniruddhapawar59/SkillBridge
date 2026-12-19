
import { useContext, useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
    const { user, token, logout } = useContext(AuthContext);
    const [goals, setGoals] = useState([]);

const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    inProgress: 0,
    notStarted: 0
});
useEffect(() => {
    const fetchDashboardGoals = async () => {
        try {
            const response = await API.get("/goals", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const allGoals = response.data;

            setGoals(allGoals);

            setStats({
                total: allGoals.length,
                completed: allGoals.filter(
                    goal => goal.status === "Completed"
                ).length,
                inProgress: allGoals.filter(
                    goal => goal.status === "In Progress"
                ).length,
                notStarted: allGoals.filter(
                    goal => goal.status === "Not Started"
                ).length
            });

        } catch (error) {
            console.log("Unable to fetch dashboard goals:", error);
        }
    };

    if (token) {
        fetchDashboardGoals();
    }
}, [token]);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>SkillBridge</h1>

                <div>
                    <span>Welcome, {user?.name}</span>
                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </header>

            <main className="dashboard-content">
                <h2>Student Dashboard</h2>
                <p>
                    Track your skills, manage learning goals,
                    and monitor your progress.
                </p>

                <div className="stats-container">
                    <div className="stat-card">
                        <h3>{stats.total}</h3>
                        <p>Total Goals</p>
                    </div>

                    <div className="stat-card">
                        <h3>{stats.inProgress}</h3>
                        <p>In Progress</p>
                    </div>

                    <div className="stat-card">
                        <h3>{stats.completed}</h3>
                        <p>Completed</p>
                    </div>

                    <div className="stat-card">
    <h3>Not Started</h3>
    <p>{stats.notStarted}</p>
</div>
                </div>

                <h2>My Learning Goals</h2>
                <button onClick={() => window.location.href = "/goals"}>
    Manage Learning Goals
</button>
                <p>No learning goals added yet.</p>
            </main>
        </div>
    );
}

export default Dashboard;
