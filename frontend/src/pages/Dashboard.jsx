import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalAutos: 0,
    totalVentas: 0,
  });

  const cargarStats = async () => {
    const res = await fetch("http://localhost:3001/stats");
    const data = await res.json();
    setStats(data);
  };

  useEffect(() => {
    cargarStats();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>🏠 Panel principal</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: 20 }}>

        <div style={{
          padding: 20,
          background: "#111827",
          color: "white",
          borderRadius: 10,
          width: 200
        }}>
          <h2>🚗 Autos</h2>
          <p style={{ fontSize: 30 }}>{stats.totalAutos}</p>
        </div>

        <div style={{
          padding: 20,
          background: "#16a34a",
          color: "white",
          borderRadius: 10,
          width: 200
        }}>
          <h2>💰 Ventas</h2>
          <p style={{ fontSize: 30 }}>{stats.totalVentas}</p>
        </div>

      </div>
    </div>
  );
}