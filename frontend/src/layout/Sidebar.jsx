export default function Sidebar({ setPage }) {
  return (
    <div
      style={{
        width: "250px",
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h1>🚗 Sistema</h1>

      <hr />

      <button
        onClick={() => setPage("dashboard")}
        style={buttonStyle}
      >
        📊 Panel de control
      </button>

      <button
        onClick={() => setPage("inventario")}
        style={buttonStyle}
      >
        🚗 Inventario
      </button>

      <button
        onClick={() => setPage("agregar")}
        style={buttonStyle}
      >
        ➕ Agregar coche
      </button>

      <button
        onClick={() => setPage("ventas")}
        style={buttonStyle}
      >
        💰 Ventas
      </button>

      <button
        onClick={() => setPage("registro")}
        style={buttonStyle}
      >
        📋 Registro ventas
      </button>
    </div>
  );
}

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
};