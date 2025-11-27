export default function Navbar({ setView }) {
  return (
    <nav style={{background:"#222",color:"white",padding:"10px"}}>
      <button onClick={() => setView("trips")}>Trips</button>
      <button onClick={() => setView("add")}>Add Booking</button>
      <button onClick={() => setView("history")}>History</button>
      <button onClick={() => setView("summary")}>Summary</button>
    </nav>
  );
}
