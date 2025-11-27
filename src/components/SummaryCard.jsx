import { useEffect, useState } from "react";

export default function SummaryCard() {
  const [summary, setSummary] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/summary")
      .then(res => res.json())
      .then(setSummary);
  }, []);

  return (
    <div>
      <h2>Bookings per Destination</h2>
      {Object.entries(summary).map(([dest,count]) => (
        <div key={dest}>
          {dest}: {count}
        </div>
      ))}
    </div>
  );
}
