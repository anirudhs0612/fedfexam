import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import TripList from "./components/TripList.jsx";
import AddBooking from "./components/AddBooking.jsx";
import BookingHistory from "./components/BookingHistory.jsx";
import SummaryCard from "./components/SummaryCard.jsx";

function App() {
  const [trips, setTrips] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [view, setView] = useState("trips");

  useEffect(() => {
    fetch("http://localhost:5000/trips")
      .then(res => res.json())
      .then(setTrips);

    fetch("http://localhost:5000/bookings")
      .then(res => res.json())
      .then(setBookings);
  }, []);

  const addBooking = (trip) => {
    fetch("http://localhost:5000/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(trip)
    })
      .then(res => res.json())
      .then(b => setBookings([...bookings, b]));
  };

  return (
    <div>
      <Navbar setView={setView} />

      {view === "trips" && <TripList trips={trips} addBooking={addBooking} />}
      {view === "add" && <AddBooking addBooking={addBooking} />}
      {view === "history" && <BookingHistory bookings={bookings} />}
      {view === "summary" && <SummaryCard />}
    </div>
  );
}

export default App;
