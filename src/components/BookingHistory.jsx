export default function BookingHistory({ bookings }) {
  return (
    <div>
      <h2>Booking History</h2>
      {bookings.map(b => (
        <div key={b.id}>
          {b.destination} - ₹{b.price}
        </div>
      ))}
    </div>
  );
}
