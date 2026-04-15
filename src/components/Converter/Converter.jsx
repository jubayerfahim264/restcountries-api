import { useState } from "react";
import { Link } from "react-router-dom";

export default function Converter() {
  const [area, setArea] = useState(147570);
  const [unit, setUnit] = useState("km");

  const formatAreaSmart = (area, unit) => {
    let value = area;
    let unitLabel = "km²";

    if (unit === "mi") {
      value = area * 0.386102;
      unitLabel = "mi²";
    }
    if (value >= 1_000_000_000_000) {
      return (
        (value / 1_000_000_000_000).toFixed(2) + "Trillion " + " " + unitLabel
      );
    } else if (value >= 1_000_000_000) {
      return (value / 1_000_000_000).toFixed(2) + "Billion " + " " + unitLabel;
    } else if (value >= 1_000_000) {
      return (value / 1_000_000).toFixed(2) + " Million " + " " + unitLabel;
    } else if (value >= 1_000) {
      return (value / 1_000).toFixed(2) + " Thousand " + " " + unitLabel;
    } else {
      return value.toFixed(2) + " " + unitLabel;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow-md w-80">
        <button className="border">
          <Link to={"/"}>Go Back</Link>
        </button>
        <h2 className="text-xl font-bold my-4 text-center">Area Formatter</h2>

        <input
          type="number"
          value={area}
          onChange={(e) => setArea(Number(e.target.value))}
          className="w-full p-2 border rounded mb-4"
          placeholder="Enter area"
        />

        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        >
          <option value="km">Kilometer² (km²)</option>
          <option value="mi">Miles² (mi²)</option>
        </select>

        <div className="text-center text-lg font-semibold">
          {formatAreaSmart(area, unit)}
        </div>
      </div>
    </div>
  );
}
