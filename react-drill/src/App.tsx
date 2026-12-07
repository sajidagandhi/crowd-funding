
import { useState } from "react";

function App() {
  // use states
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState(10);
  const [people, setPeople] = useState("1");

  // Convert input strings into numbers
  const billNum = parseFloat(bill) || 0;

  const peopleNum = Math.max(1, parseInt(people) || 1);

  // Derived calculations
  const tip = (billNum * tipPercent) / 100;

  const total = billNum + tip;

  const perPerson = total / peopleNum;

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white flex items-center justify-center">

      <div className="w-full max-w-lg rounded-2xl bg-slate-800 p-7 shadow-xl">

      
        <h1 className="text-3xl font-bold text-center">
          Bill Splitter
        </h1>

        <p className="mt-2 text-center text-slate-400">
          Split your restaurant bill easily
        </p>

        <div className="mt-8">
          <label className="mb-2 block font-semibold">
            Bill Amount (₹)
          </label>

          <input
            type="number"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
            placeholder="Enter bill amount"
            min="0"
            className="w-full rounded-lg p-3 text-white"
          />
        </div>

        <div className="mt-6">
          <label className="mb-3 block font-semibold">
            Select Tip Percentage
          </label>

          <div className="grid grid-cols-4 gap-2">
            {[5, 10, 15, 20].map((percent) => (
              <button
                key={percent}
                onClick={() => setTipPercent(percent)}
                className={`rounded-lg py-3 font-bold ${
                  tipPercent === percent
                    ? "bg-blue-500 text-white"
                    : "bg-slate-700 text-slate-300"
                }`}
              >
                {percent}%
              </button>
            ))}
          </div>
        </div>
        
        <div className="mt-6">
          <label className="mb-2 block font-semibold">
            Number of People
          </label>

          <input
            type="number"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            min="1"
            className="w-full rounded-lg p-3 text-white"
          />
        </div>

        <div className="mt-8 space-y-4 rounded-xl bg-slate-900 p-5">

          <div className="flex justify-between">
            <span className="text-slate-400">
              Total Tip
            </span>

            <span className="font-bold">
              ₹{tip.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">
              Total to Pay
            </span>

            <span className="font-bold">
              ₹{total.toFixed(2)}
            </span>
          </div>

          <div className="border-t border-slate-700 pt-4">
            <p className="text-slate-400">
              Amount Per Person
            </p>

            {billNum > 0 && (
              <h2 className="mt-2 text-3xl font-bold text-green-400">
                ₹{perPerson.toFixed(2)}
              </h2>
            )}

            <p className="mt-2 text-sm text-slate-400">
              {peopleNum} {peopleNum === 1 ? "person" : "people"}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App
