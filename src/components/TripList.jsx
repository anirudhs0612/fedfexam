export default function TripList({ trips, addBooking }) {
  return (
    <div>
      <h2>Available Trips</h2>
      {trips.map(t => (
        <div key={t.id}>
          {t.destination} - ₹{t.price}
          <button onClick={() => addBooking(t)}>Book</button>
        </div>
      ))}
    </div>
  );
}
