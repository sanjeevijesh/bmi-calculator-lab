import React, { useState } from "react";

export default function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const calculateBMI = () => {
    if (weight && height) {
      const bmiValue = (weight / ((height / 100) ** 2)).toFixed(2);
      setBmi(bmiValue);
    }
  };

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h2 className="text-xl font-bold mb-4">BMI Calculator</h2>
      <input
        type="number"
        placeholder="Weight (kg)"
        className="border p-2 w-full mb-2"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <input
        type="number"
        placeholder="Height (cm)"
        className="border p-2 w-full mb-2"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />
      <button
        onClick={calculateBMI}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Calculate
      </button>
      {bmi && (
        <p className="mt-3">
          Your BMI is: <strong>{bmi}</strong>
        </p>
      )}
    </div>
  );
}
