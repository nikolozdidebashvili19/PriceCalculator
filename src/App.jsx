import { useState } from "react";

const HOURS_PER_WORKDAY = 8;
const WORKDAYS_PER_WORKWEEK = 5;

function App() {
  const [hourlyPay, setHourlyPay] = useState("");
  const [itemPrice, setItemPrice] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculate = () => {
    const pay = Number(hourlyPay);
    const price = Number(itemPrice);

    if (!hourlyPay || !itemPrice || pay <= 0 || price <= 0) {
      setError("Enter your hourly pay and the item price (both greater than 0).");
      setResult(null);
      return;
    }

    setError("");
    const hours = price / pay;
    setResult({
      hours,
      workdays: hours / HOURS_PER_WORKDAY,
      workweeks: hours / HOURS_PER_WORKDAY / WORKDAYS_PER_WORKWEEK,
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") calculate();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-4xl font-semibold text-slate-900">
          Life Cost Calculator
        </h1>
        <p className="mt-2 text-slate-500 max-w-sm mx-auto">
          See what things really cost you — in time, not just money.
        </p>

        <div className="flex flex-row items-center justify-center mt-4">
          <p className="text-slate-500">your pay per hour:</p>
          <input
            value={hourlyPay}
            onChange={(e) => setHourlyPay(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-20 h-6 ml-2 border rounded-sm px-1"
            type="number"
            min="0"
          />
        </div>

        <div className="flex flex-row items-center justify-center mt-2">
          <p className="text-slate-500">item price you want to buy:</p>
          <input
            value={itemPrice}
            onChange={(e) => setItemPrice(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-20 h-6 ml-2 border rounded-sm px-1"
            type="number"
            min="0"
          />
        </div>

        <button
          onClick={calculate}
          className="rounded-sm bg-blue-400 text-white mt-5 px-4 py-1 hover:bg-blue-500 transition-colors"
        >
          calculate
        </button>

        {error && <p className="mt-4 text-red-500 text-sm">{error}</p>}

        {result && (
          <div className="mt-6 bg-white border rounded-md px-6 py-4 text-left inline-block shadow-sm">
            <p className="text-slate-700">
              You need to work{" "}
              <span className="font-semibold">{result.hours.toFixed(1)} hours</span>
            </p>
            <p className="text-slate-700">
              That's{" "}
              <span className="font-semibold">{result.workdays.toFixed(1)} workdays</span>
            </p>
            <p className="text-slate-700">
              <span className="font-semibold">{result.workweeks.toFixed(1)} workweeks</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
