import { useState } from "react";

export default function SecondsConverterApp() {
  const [seconds, setSeconds] = useState(0);
  const [result, setResult] = useState(null);

  function convertSeconds(total) {
    const hours = Math.floor(total / 3600);
    const remaining = total % 3600;
    const minutes = Math.floor(remaining / 60);
    const secs = remaining % 60;
    return { hours, minutes, secs };
  }

  const handleConvert = () => {
    const total = parseInt(seconds, 10) || 0;
    const r = convertSeconds(total);
    setResult(r);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-center">Seconds Converter</h1>

        <input
          type="number"
          className="w-full p-3 border rounded-xl"
          placeholder="Enter seconds"
          value={seconds}
          onChange={(e) => setSeconds(e.target.value)}
        />

        <button
          onClick={handleConvert}
          className="w-full p-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600"
        >
          Convert
        </button>

        {result && (
          <div className="mt-4 p-4 bg-gray-50 rounded-xl text-center shadow-inner">
            <p className="text-lg font-semibold">Result:</p>
            <p className="text-xl font-mono">
              {result.hours.toString().padStart(2, "0")}: 
              {result.minutes.toString().padStart(2, "0")}: 
              {result.secs.toString().padStart(2, "0")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
