import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount((prev) => prev + 1);
  // Math.max keeps the value from ever dropping below 0
  const handleDecrement = () => setCount((prev) => Math.max(0, prev - 1));
  const handleReset = () => setCount(0);

  return (
    <section className="card counter-card">
      <h2>Counter</h2>
      <p className="value" aria-live="polite">
        {count}
      </p>

      {count === 0 && <p className="message warning">Minimum limit reached</p>}

      <div className="buttons">
        <button
          className="btn btn-secondary"
          onClick={handleDecrement}
          disabled={count === 0}>
          Decrement
        </button>
        <button className="btn btn-primary" onClick={handleIncrement}>
          Increment
        </button>
        <button className="btn btn-ghost" onClick={handleReset}>
          Reset
        </button>
      </div>
    </section>
  );
}
