
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Flights from "./pages/Flights";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="/flights" element={
                    <>
                        <Navbar />
                        <Flights />
                    </>
                } />

                <Route path="/my-bookings" element={
                    <>
                        <Navbar />
                        <MyBookings />
                    </>
                } />

                <Route path="/admin" element={
                    <>
                        <Navbar />
                        <AdminDashboard />
                    </>
                } />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
