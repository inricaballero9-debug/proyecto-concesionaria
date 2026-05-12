import { useState } from "react";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Inventario from "./pages/Inventario";
import AgregarCoche from "./pages/AgregarCoche";
import Ventas from "./pages/Ventas";
import RegistroVentas from "./pages/RegistroVentas";
import Usuarios from "./pages/Usuarios";

export default function App() {
  const [logged, setLogged] = useState(false);
  const [page, setPage] = useState("dashboard");

  if (!logged) {
    return <Login onLogin={() => setLogged(true)} />;
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ width: "220px", background: "#111827", color: "white", padding: "10px" }}>
        <h3>🚗 Sistema</h3>

        <button onClick={() => setPage("dashboard")}>🏠 Panel</button><br />
        <button onClick={() => setPage("inventario")}>🚗 Inventario</button><br />
        <button onClick={() => setPage("agregar")}>➕ Agregar</button><br />
        <button onClick={() => setPage("ventas")}>💰 Ventas</button><br />
        <button onClick={() => setPage("registro")}>📋 Registro</button><br />
        <button onClick={() => setPage("usuarios")}>👤 Usuarios</button>
      </div>

      <div style={{ flex: 1 }}>
        {page === "dashboard" && <Dashboard />}
        {page === "inventario" && <Inventario key={page} />}
        {page === "agregar" && <AgregarCoche />}
        {page === "ventas" && <Ventas />}
        {page === "registro" && <RegistroVentas />}
        {page === "usuarios" && <Usuarios />}
      </div>
    </div>
  );
}