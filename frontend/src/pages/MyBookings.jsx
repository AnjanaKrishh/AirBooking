
import { useEffect, useState } from "react";
import api from "../services/api";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [error, setError] = useState("Loading...");

    const fetchBookings = async () => {
        try {
            const response = await api.get("bookings/my-trips/");
            setBookings(response.data);
            setError("");
        } catch (err) {
            setError("Unable to load bookings.");
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleCancel = async (bookingId) => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (!confirmCancel) return;

        try {
            await api.post(`bookings/${bookingId}/cancel/`);
            alert("Booking cancelled successfully!");
            fetchBookings();
        } catch (err) {
            alert(
                err.response?.data?.error ||
                "Unable to cancel booking."
            );
        }
    };

    return (
        <div className="bookings-page">

            <div className="bookings-header">
                <p className="hero-tag">YOUR TRAVEL JOURNEY</p>
                <h1>My Bookings</h1>
                <p>All your journeys, together in one place.</p>
            </div>

            {error && (
                <p className="booking-error">{error}</p>
            )}

            {!error && bookings.length === 0 && (
                <div className="empty-bookings">
                    <h2>No bookings yet</h2>
                    <p>Your next adventure is waiting for you.</p>
                </div>
            )}

            <div className="booking-list">

                {bookings.map((booking) => (
                    <div className="booking-card" key={booking.id}>

                        <div className="booking-card-header">
                            <div>
                                <p className="booking-label">
                                    BOOKING REFERENCE
                                </p>
                                <h3>Booking #{booking.id}</h3>
                            </div>

                            <span className={
                                booking.booking_status === "Cancelled"
                                    ? "status-cancelled"
                                    : "status-confirmed"
                            }>
                                {booking.booking_status}
                            </span>
                        </div>

                        {booking.flight_details && (
                            <>
                                <div className="booking-airline">
                                    <h3>
                                        {booking.flight_details.airline_name}
                                    </h3>
                                    <span>
                                        {booking.flight_details.flight_number}
                                    </span>
                                </div>

                                <div className="booking-route">

                                    <div className="booking-location">
                                        <h2>
                                            {booking.flight_details.departure_airport}
                                        </h2>
                                        <p>Departure</p>
                                        <small>
                                            {new Date(
                                                booking.flight_details.departure_time
                                            ).toLocaleString("en-IN")}
                                        </small>
                                    </div>

                                    <div className="booking-route-line">
                                        <span>✈</span>
                                        <div></div>
                                    </div>

                                    <div className="booking-location">
                                        <h2>
                                            {booking.flight_details.arrival_airport}
                                        </h2>
                                        <p>Arrival</p>
                                        <small>
                                            {new Date(
                                                booking.flight_details.arrival_time
                                            ).toLocaleString("en-IN")}
                                        </small>
                                    </div>

                                </div>
                            </>
                        )}

                        <div className="booking-footer">

                            <div>
                                <p>Passengers / Seats</p>
                                <strong>{booking.seats_booked}</strong>
                            </div>

                            <div>
                                <p>Total Amount</p>
                                <h2>₹{booking.total_price}</h2>
                            </div>

                            {booking.booking_status !== "Cancelled" && (
                                <button
                                    className="cancel-button"
                                    onClick={() => handleCancel(booking.id)}
                                >
                                    Cancel Booking
                                </button>
                            )}

                        </div>

                    </div>
                ))}

            </div>
        </div>
    );
}

export default MyBookings;
