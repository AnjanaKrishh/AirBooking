
import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [flights, setFlights] = useState([]);
    const [error, setError] = useState("");

    const fetchData = async () => {
        try {
            const userResponse = await api.get("auth/admin/users/pending/");
            const flightResponse = await api.get("flights/admin/");

            setUsers(userResponse.data);
            setFlights(flightResponse.data);
            setError("");
        } catch (err) {
            setError("Unable to load admin data. Please login as admin.");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleApproval = async (id, action) => {
        try {
            await api.post(`auth/admin/users/${id}/${action}/`);
            alert(`User ${action}d successfully!`);
            fetchData();
        } catch (err) {
            alert("Unable to update user.");
        }
    };

    const handleStatus = async (id, status) => {
        try {
            await api.put(`flights/admin/${id}/status/`, { status });
            alert("Flight status updated!");
            fetchData();
        } catch (err) {
            alert("Unable to update flight status.");
        }
    };

    return (
        <div className="admin-page">

            <div className="admin-header">
                <p className="hero-tag">AIRBOOKING MANAGEMENT</p>
                <h1>Admin Dashboard</h1>
                <p>Manage users and monitor your flight operations.</p>
            </div>

            {error && <p className="admin-error">{error}</p>}

            <div className="admin-stats">

                <div className="admin-stat-card">
                    <p>Pending Users</p>
                    <h2>{users.length}</h2>
                </div>

                <div className="admin-stat-card">
                    <p>Total Flights</p>
                    <h2>{flights.length}</h2>
                </div>

                <div className="admin-stat-card">
                    <p>Scheduled Flights</p>
                    <h2>
                        {flights.filter(
                            flight => flight.status === "Scheduled"
                        ).length}
                    </h2>
                </div>

            </div>

            <section className="admin-section">

                <div className="admin-section-heading">
                    <div>
                        <h2>User Approvals</h2>
                        <p>Review new account registration requests.</p>
                    </div>
                    <span>{users.length} Pending</span>
                </div>

                {users.length === 0 && !error ? (
                    <div className="admin-empty">
                        No pending user requests.
                    </div>
                ) : (
                    <div className="admin-user-list">

                        {users.map((user) => (
                            <div className="admin-user-card" key={user.id}>

                                <div className="admin-user-info">
                                    <h3>{user.username}</h3>
                                    <p>{user.email}</p>
                                </div>

                                <div className="admin-actions">
                                    <button
                                        className="approve-button"
                                        onClick={() =>
                                            handleApproval(user.id, "approve")
                                        }
                                    >
                                        Approve
                                    </button>

                                    <button
                                        className="reject-button"
                                        onClick={() =>
                                            handleApproval(user.id, "reject")
                                        }
                                    >
                                        Reject
                                    </button>
                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </section>

            <section className="admin-section">

                <div className="admin-section-heading">
                    <div>
                        <h2>Flight Management</h2>
                        <p>Monitor and update flight statuses.</p>
                    </div>
                    <span>{flights.length} Flights</span>
                </div>

                <div className="admin-flight-list">

                    {flights.map((flight) => (
                        <div className="admin-flight-card" key={flight.id}>

                            <div>
                                <h3>{flight.airline_name}</h3>
                                <p>{flight.flight_number}</p>
                                <p>
                                    {flight.departure_airport} → {flight.arrival_airport}
                                </p>
                            </div>

                            <div className="admin-flight-status">
                                <label>Flight Status</label>

                                <select
                                    value={flight.status}
                                    onChange={(e) =>
                                        handleStatus(flight.id, e.target.value)
                                    }
                                >
                                    <option value="Scheduled">Scheduled</option>
                                    <option value="Delayed">Delayed</option>
                                    <option value="Cancelled">Cancelled</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>

                        </div>
                    ))}

                </div>

            </section>

        </div>
    );
}

export default AdminDashboard;
