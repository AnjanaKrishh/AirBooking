
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/auth/login/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        username: username,
                        password: password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.detail || data.error || JSON.stringify(data));
                return;
            }

            localStorage.setItem("access_token", data.access);
            localStorage.setItem("refresh_token", data.refresh);

            navigate("/flights");

        } catch (err) {
            setError("Unable to connect to the backend.");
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
                        <span className="auth-tagline">
                            TRAVEL WITHOUT LIMITS
                        </span>

                        <h1>The world is waiting for you.</h1>

                        <p>
                            Find your next destination, book your flight,
                            and let your journey begin.
                        </p>

                        <div className="flight-decoration">✈</div>
                    </div>

                    <p className="auth-footer-text">
                        Your journey. Your destination.
                    </p>
                </div>

                <div className="auth-form-section">
                    <div className="auth-form-content">

                        <span className="auth-small-label">
                            WELCOME BACK
                        </span>

                        <h2>Sign in to AirBooking</h2>

                        <p className="auth-description">
                            Enter your details to access your account.
                        </p>

                        {error && (
                            <div className="auth-message error">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="auth-form">

                            <div className="auth-field">
                                <label>Username</label>
                                <input
                                    type="text"
                                    placeholder="Enter your username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="auth-field">
                                <label>Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="auth-submit"
                                disabled={loading}
                            >
                                {loading ? "Signing in..." : "Sign In"}
                                <span>→</span>
                            </button>

                        </form>

                        <p className="auth-switch">
                            Don't have an account?
                            <Link to="/register"> Create account</Link>
                        </p>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Login;
