"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

const crops = [
  { name: "Rice", N: 100, P: 50, K: 50 },
  { name: "Wheat", N: 80, P: 40, K: 40 },
  { name: "Maize", N: 90, P: 45, K: 45 },
  { name: "Sugarcane", N: 120, P: 60, K: 120 },
  { name: "Cotton", N: 90, P: 45, K: 60 },
  { name: "Tomato", N: 100, P: 50, K: 100 },
  { name: "Potato", N: 110, P: 60, K: 110 },
];

export default function Home() {
  const [nitrogen, setNitrogen] = useState(0);
  const [phosphorus, setPhosphorus] = useState(0);
  const [potassium, setPotassium] = useState(0);
  const [selectedCrop, setSelectedCrop] = useState("Rice");

  let bestCrop = crops[0];
  let lowestScore = Infinity;

  for (const crop of crops) {
    const score =
      Math.abs(nitrogen - crop.N) +
      Math.abs(phosphorus - crop.P) +
      Math.abs(potassium - crop.K);

    if (score < lowestScore) {
      lowestScore = score;
      bestCrop = crop;
    }
  }

  const selectedCropData =
    crops.find((c) => c.name === selectedCrop) || crops[0];

  const nitrogenGap = selectedCropData.N - nitrogen;
  const phosphorusGap = selectedCropData.P - phosphorus;
  const potassiumGap = selectedCropData.K - potassium;

  let fertility = "Low Fertility";

  if (
    nitrogen > 80 &&
    phosphorus > 40 &&
    potassium > 40
  ) {
    fertility = "Highly Fertile";
  } else if (
    nitrogen > 50 &&
    phosphorus > 25 &&
    potassium > 25
  ) {
    fertility = "Moderately Fertile";
  }

  const fertilizer: string[] = [];

  if (nitrogenGap > 0) fertilizer.push("Urea");
  if (phosphorusGap > 0) fertilizer.push("DAP");
  if (potassiumGap > 0) fertilizer.push("MOP");

  if (fertilizer.length === 0) {
    fertilizer.push("No Fertilizer Required");
  }

  const chartData = [
    {
      nutrient: "Nitrogen",
      Available: nitrogen,
      Required: selectedCropData.N,
    },
    {
      nutrient: "Phosphorus",
      Available: phosphorus,
      Required: selectedCropData.P,
    },
    {
      nutrient: "Potassium",
      Available: potassium,
      Required: selectedCropData.K,
    },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "30px",
      }}
    >
      <h1 style={{ fontSize: "38px", marginBottom: "20px" }}>
        🌱 Smart Agriculture Dashboard
      </h1>

      <h2>Enter Soil NPK Values</h2>

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          marginTop: "20px",
        }}
      >
        <input
          type="number"
          placeholder="Nitrogen"
          value={nitrogen}
          onChange={(e) => setNitrogen(Number(e.target.value))}
          style={{ padding: "10px", borderRadius: "8px" }}
        />

        <input
          type="number"
          placeholder="Phosphorus"
          value={phosphorus}
          onChange={(e) => setPhosphorus(Number(e.target.value))}
          style={{ padding: "10px", borderRadius: "8px" }}
        />

        <input
          type="number"
          placeholder="Potassium"
          value={potassium}
          onChange={(e) => setPotassium(Number(e.target.value))}
          style={{ padding: "10px", borderRadius: "8px" }}
        />

        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          style={{ padding: "10px", borderRadius: "8px" }}
        >
          {crops.map((crop) => (
            <option key={crop.name} value={crop.name}>
              {crop.name}
            </option>
          ))}
        </select>
      </div>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>Nitrogen</h3>
          <h1>{nitrogen}</h1>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>Phosphorus</h3>
          <h1>{phosphorus}</h1>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>Potassium</h3>
          <h1>{potassium}</h1>
        </div>
      </div>

      <div
        style={{
          width: "100%",
          height: "450px",
          marginTop: "30px",
          background: "#111827",
          borderRadius: "12px",
          padding: "20px",
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="nutrient" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Available" fill="#22c55e" />
            <Bar dataKey="Required" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div
        style={{
          marginTop: "30px",
          background: "#1e293b",
          padding: "25px",
          borderRadius: "12px",
        }}
      >
        <h2>🌾 Recommended Crop: {bestCrop.name}</h2>

        <h3>🌱 Soil Fertility: {fertility}</h3>

        <hr style={{ margin: "20px 0" }} />

        <h2>Selected Crop: {selectedCrop}</h2>

        <p>
          Required NPK: N={selectedCropData.N}, P={selectedCropData.P}, K=
          {selectedCropData.K}
        </p>

        <p>
          Nitrogen:
          {nitrogenGap > 0
            ? ` Need ${nitrogenGap}`
            : " Sufficient"}
        </p>

        <p>
          Phosphorus:
          {phosphorusGap > 0
            ? ` Need ${phosphorusGap}`
            : " Sufficient"}
        </p>

        <p>
          Potassium:
          {potassiumGap > 0
            ? ` Need ${potassiumGap}`
            : " Sufficient"}
        </p>

        <hr style={{ margin: "20px 0" }} />

        <h2>🧪 Fertilizer Recommendation</h2>

        <ul>
          {fertilizer.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}