import { useState } from "react";

export default function RandomNumberGenerator() {
  const [number, setNumber] = useState(null);

  const handleGenerate = () => {
    // Random integer from 1 to 100 (inclusive)
    setNumber(Math.floor(Math.random() * 100) + 1);
  };

  return (
    <section className="card rng-card">
      <h2>Random Number Generator</h2>

      {number === null ? (
        <p className="message muted">No number generated yet</p>
      ) : (
        <p className="value">{number}</p>
      )}

      <div className="buttons">
        <button className="btn btn-accent" onClick={handleGenerate}>
          Generate Random Number
        </button>
      </div>
    </section>
  );
}
