import { useState } from "react";

export default function Ventas() {
  const [idCarro, setIdCarro] = useState("");
  const [cliente, setCliente] = useState("");

  const vender = async () => {
    const res = await fetch("http://localhost:3001/ventas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        idCarro,
        cliente,
      }),
    });

    const data = await res.json();

    if (data.error) {
      alert(data.error);
      return;
    }

    alert("✅ Venta registrada");

    setIdCarro("");
    setCliente("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>💰 Vender auto</h1>

      <input
        placeholder="ID del auto"
        value={idCarro}
        onChange={(e) => setIdCarro(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Cliente"
        value={cliente}
        onChange={(e) => setCliente(e.target.value)}
      />

      <br /><br />

      <button onClick={vender}>
        Registrar venta
      </button>
    </div>
  );
}