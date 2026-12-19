
import { useState, useEffect, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function Goals() {
    const { token } = useContext(AuthContext);

    const [goals, setGoals] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Programming");
    const [targetDate, setTargetDate] = useState("");
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const fetchGoals = async () => {
        try {
            const response = await API.get("/goals", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setGoals(response.data);
            console.log("Fetched Goals:", response.data);
        } catch (err) {
    const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Unable to load learning goals. Please try again.";

    setError(message);
}
    };

    useEffect(() => {
    if (token) {
        fetchGoals();
    } else {
        setError("Login token missing. Please log in again.");
    }
}, [token]);

    const addGoal = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await API.post(
                "/goals",
                { title, description, category, targetDate },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTitle("");
            setDescription("");
            setCategory("Programming");
            setTargetDate("");

            fetchGoals();
        } catch (err) {
    const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Unable to add goal. Please try again.";

    setError(message);
}
    };
const editGoal = async (goal) => {
    const newTitle = window.prompt("Enter updated goal title:", goal.title);

    if (!newTitle || !newTitle.trim()) return;

    try {
        await API.put(
            `/goals/${goal._id}`,
            { title: newTitle.trim() },
            { headers: { Authorization: `Bearer ${token}` } }
        );

        fetchGoals();
        alert("Goal updated successfully!");
    } catch (err) {
    const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Unable to update goal. Please try again.";

    setError(message);
}
};

const deleteGoal = async (id) => {
    if (!window.confirm("Are you sure you want to delete this goal?")) return;

    try {
        await API.delete(`/goals/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        fetchGoals();
        alert("Goal deleted successfully!");
    } catch (err) {
    const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Unable to delete goal. Please try again.";

    setError(message);
}
};
    return (
        <div className="dashboard-content">
            <h2>Add Learning Goal</h2>

            {error && <p className="error">{error}</p>}

            <form className="auth-form" onSubmit={addGoal}>
                <input
                    type="text"
                    placeholder="Goal title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option>Programming</option>
                    <option>Web Development</option>
                    <option>Database</option>
                    <option>Communication</option>
                    <option>Other</option>
                </select>

                <label>Target Date</label>

                <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    required
                />

                <button type="submit">Add Goal</button>
            </form>
<button onClick={() => window.location.href = "/dashboard"}>
    Back to Dashboard
</button>
            <h2>My Learning Goals</h2>
            <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
>
    <option value="All">All Status</option>
    <option value="Not Started">Not Started</option>
    <option value="In Progress">In Progress</option>
    <option value="Completed">Completed</option>
</select>
            <input
    type="text"
    placeholder="Search learning goals..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
/>

            {goals.length === 0 ? (
                <p>No learning goals added yet.</p>
            ) : (
                goals.filter((goal) => {
    const matchesSearch =
        goal.title.toLowerCase().includes(search.toLowerCase()) ||
        goal.category.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
        statusFilter === "All" || goal.status === statusFilter;

    return matchesSearch && matchesStatus;
}).map((goal) => (
                    <div className="stat-card" key={goal._id}>
                        <h3>{goal.title}</h3>
                        <p>{goal.description}</p>
                        <p>Category: {goal.category}</p>
                        <p>Target: {goal.targetDate.split("T")[0]}</p>
                        <p>Status: {goal.status}</p>
                        <p>Progress: {goal.progress}%</p>
                        <input
    type="number"
    min="0"
    max="100"
    placeholder="Update progress (%)"
    onChange={(e) => {
        goal.newProgress = e.target.value;
    }}
/>

<button
    onClick={async () => {
        try {
            await API.put(
                `/goals/${goal._id}`,
                {
                    progress: Number(goal.newProgress),
                    status:
                        Number(goal.newProgress) === 100
                            ? "Completed"
                            : Number(goal.newProgress) > 0
                            ? "In Progress"
                            : "Not Started"
                },
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            await fetchGoals();
            setError("");
        } catch (err) {
            const message =
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Unable to update progress. Please try again.";

            setError(message);
        }
    }}
>
    Update Progress
</button>
                        <button onClick={() => editGoal(goal)}>
    Edit
</button>

<button onClick={() => deleteGoal(goal._id)}>
    Delete
</button>
                    </div>
                ))
            )}
        </div>
    );
}

export default Goals;
