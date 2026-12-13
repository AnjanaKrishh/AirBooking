
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <h2>AirBooking</h2>

            <div className="nav-links">
                <Link to="/flights">Flights</Link>
                <Link to="/my-bookings">My Bookings</Link>
                <button onClick={handleLogout}>Logout</button>
            </div>
        </nav>
    );
}

export default Navbar;
