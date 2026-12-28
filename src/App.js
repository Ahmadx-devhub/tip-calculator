import { useState } from "react";
import { split } from "./split";
import "./App.css";

const money = cents => "$" + (cents / 100).toFixed(2);

export default function App() {
  const [bill, setBill] = useState("");
  const [people, setPeople] = useState("2");
  const [ratings, setRatings] = useState([0, 0]);
  const result = split(bill, ratings[0], ratings[1], Number(people));

  return (
    <main className="App">
      <h1>Tip calculator</h1>
      <section className="tip-calculator">
        <label className="input-group">Bill amount ($)
          <input type="number" min="0.01" max="1000000000" step="0.01" placeholder="0.00"
            value={bill} onChange={e => setBill(e.target.value)} />
        </label>
        {["Your service rating", "Your friend’s rating"].map((label, i) =>
          <label key={label} className="input-group">{label}
            <select value={ratings[i]} onChange={e =>
              setRatings(ratings.map((rate, j) => i === j ? Number(e.target.value) : rate))}>
              {[0, 5, 10, 15, 20, 25].map(rate => <option key={rate} value={rate}>{rate}%</option>)}
            </select>
          </label>
        )}
        <label className="input-group">Split between
          <input type="number" min="1" max="100" value={people} onChange={e => setPeople(e.target.value)} />
        </label>
        <div role="status">
          {result ? <>
            <p>Tip ({result.rate}%) · {money(result.tip)}</p>
            <h2>Total {money(result.total)}</h2>
            <p>{Number(people) - result.extra} × {money(result.each)}
              {result.extra > 0 && <> + {result.extra} × {money(result.each + 1)}</>}</p>
          </> : bill && <p>Enter a positive bill with up to two decimals and 1–100 people.</p>}
        </div>
        <button className="reset-btn" onClick={() => {
          setBill(""); setRatings([0, 0]); setPeople("2");
        }}>Reset</button>
      </section>
    </main>
  );
}
