
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        first_name: "",
        last_name: "",
        password: "",
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");
        setLoading(true);

        try {
            await api.post("auth/register/", formData);

            setMessage(
                "Registration successful! Your account is waiting for admin approval."
            );

            setTimeout(() => navigate("/login"), 2500);

        } catch (err) {
            const data = err.response?.data;

            setError(
                typeof data === "object" && data !== null
                    ? Object.values(data).flat().join(" ")
                    : "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <div className="auth-visual">
                    <div className="auth-brand">
                        <span className="brand-icon">✈</span>
                        <span>AirBooking</span>
                    </div>

                    <div className="auth-visual-content">
                        <span className="auth-tagline">YOUR JOURNEY BEGINS HERE</span>
                        <h1>Explore the world, one flight at a time.</h1>
                        <p>
                            Discover new destinations and make every journey
                            unforgettable with AirBooking.
                        </p>
                        <div className="flight-decoration">✈</div>
                    </div>

                    <p className="auth-footer-text">
                        Your journey. Your destination.
                    </p>
                </div>

                <div className="auth-form-section">
                    <div className="auth-form-content">
                        <span className="auth-small-label">GET STARTED</span>
                        <h2>Create an account</h2>
                        <p className="auth-description">
                            Join us and start planning your next adventure.
                        </p>

                        {message && (
                            <div className="auth-message success">{message}</div>
                        )}

                        {error && (
                            <div className="auth-message error">{error}</div>
                        )}

                        <form onSubmit={handleSubmit} className="auth-form">
                            <div className="auth-input-row">
                                <div className="auth-field">
                                    <label>First name</label>
                                    <input
                                        name="first_name"
                                        placeholder="First name"
                                        value={formData.first_name}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="auth-field">
                                    <label>Last name</label>
                                    <input
                                        name="last_name"
                                        placeholder="Last name"
                                        value={formData.last_name}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="auth-field">
                                <label>Username</label>
                                <input
                                    name="username"
                                    placeholder="Choose a username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="auth-field">
                                <label>Email address</label>
                                <input
                                    name="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="auth-field">
                                <label>Password</label>
                                <input
                                    name="password"
                                    type="password"
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="auth-submit"
                                disabled={loading}
                            >
                                {loading ? "Creating account..." : "Create Account"}
                                <span>→</span>
                            </button>
                        </form>

                        <p className="auth-switch">
                            Already have an account?
                            <Link to="/login"> Sign in</Link>
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Register;
