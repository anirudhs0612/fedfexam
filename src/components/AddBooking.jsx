import { useState } from "react";

export default function AddBooking({ addBooking }) {
  const [destination, setDestination] = useState("");
  const [price, setPrice] = useState("");

  const submit = () => {
    addBooking({ destination, price });
  };

  return (
    <div>
      <h2>Add Booking</h2>
      <input placeholder="Destination" onChange={e=>setDestination(e.target.value)} />
      <input placeholder="Price" onChange={e=>setPrice(e.target.value)} />
      <button onClick={submit}>Add</button>
    </div>
  );
}
