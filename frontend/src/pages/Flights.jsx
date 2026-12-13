
import { useState } from "react";
import api from "../services/api";

function Flights() {
    const [searchData, setSearchData] = useState({
        departure: "",
        arrival: "",
        date: "",
        seats: 1,
    });

    const [flights, setFlights] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setSearchData({
            ...searchData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.get("flights/search/", {
                params: searchData,
            });

            setFlights(response.data);

            if (response.data.length === 0) {
                setError("No flights found. Try different search details.");
            }
        } catch (err) {
            setError("Unable to search flights. Please try again.");
            setFlights([]);
        } finally {
            setLoading(false);
        }
    };

    const handleBooking = async (flightId) => {
        try {
            await api.post("bookings/", {
                flight: flightId,
                seats_booked: Number(searchData.seats),
            });

            alert("Flight booked successfully!");
        } catch (err) {
            alert(
                err.response?.data?.error ||
                "Booking failed. Please check your login and seat availability."
            );
        }
    };

    return (
        <div className="flights-page">

            <section className="flight-hero">
                <p className="hero-tag">YOUR JOURNEY BEGINS HERE</p>
                <h1>Explore the world,</h1>
                <h1 className="hero-highlight">one flight at a time.</h1>
                <p className="hero-description">
                    Find your perfect flight and travel with comfort.
                </p>
            </section>

            <section className="search-card">
                <h2>Find Your Flight</h2>
                <p className="search-subtitle">
                    Where would you like to go?
                </p>

                <form onSubmit={handleSearch} className="flight-search-form">

                    <div className="form-group">
                        <label>FROM</label>
                        <input
                            name="departure"
                            placeholder="Departure airport"
                            value={searchData.departure}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>TO</label>
                        <input
                            name="arrival"
                            placeholder="Arrival airport"
                            value={searchData.arrival}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>TRAVEL DATE</label>
                        <input
                            type="date"
                            name="date"
                            value={searchData.date}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>PASSENGERS</label>
                        <input
                            type="number"
                            name="seats"
                            min="1"
                            value={searchData.seats}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="search-button">
                        {loading ? "Searching..." : "Search Flights"}
                    </button>

                </form>
            </section>

            {error && <p className="flight-error">{error}</p>}

            <section className="results-section">
                <h2>Available Flights</h2>
                <p className="results-subtitle">
                    Choose a flight that suits your journey.
                </p>

                <div className="flight-list">

                    {flights.map((flight) => (
                        <div className="flight-card" key={flight.id}>

                            <div className="flight-airline">
                                <div>
                                    <h3>{flight.airline_name}</h3>
                                    <p>{flight.flight_number}</p>
                                </div>

                                <span className="flight-status">
                                    {flight.status}
                                </span>
                            </div>

                            <div className="flight-route">
                                <div>
                                    <h3>{flight.departure_airport}</h3>
                                    <p>Departure</p>
                                    <small>
                                        {new Date(
                                            flight.departure_time
                                        ).toLocaleString("en-IN")}
                                    </small>
                                </div>

                                <div className="route-line">
                                    <span>✈</span>
                                    <div></div>
                                </div>

                                <div>
                                    <h3>{flight.arrival_airport}</h3>
                                    <p>Arrival</p>
                                    <small>
                                        {new Date(
                                            flight.arrival_time
                                        ).toLocaleString("en-IN")}
                                    </small>
                                </div>
                            </div>

                            <div className="flight-footer">
                                <div>
                                    <p>Available seats</p>
                                    <strong>{flight.available_seats}</strong>
                                </div>

                                <div>
                                    <p>Price per seat</p>
                                    <h3>₹{flight.price}</h3>
                                </div>

                                <button
                                    onClick={() => handleBooking(flight.id)}
                                    disabled={
                                        flight.available_seats <
                                        Number(searchData.seats) ||
                                        flight.status !== "Scheduled"
                                    }
                                >
                                    Book Now
                                </button>
                            </div>

                        </div>
                    ))}

                </div>
            </section>
        </div>
    );
}

export default Flights;
