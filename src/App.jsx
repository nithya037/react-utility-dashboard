import Counter from "./Counter.jsx";
import RandomNumberGenerator from "./RandomNumberGenerator.jsx";

export default function App() {
  return (
    <main className="app">
      <h1 className="app-title">React Utility Dashboard</h1>
      <div className="cards">
        <Counter />
        <RandomNumberGenerator />
      </div>
    </main>
  );
}
