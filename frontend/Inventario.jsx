import { useState, useEffect } from "react";

export default function Inventario() {
  const [modelo, setModelo] = useState("");
  const [carros, setCarros] = useState([]);

  const cargar = () => {
    fetch("http://localhost:3001/carros")
      .then(res => res.json())
      .then(data => setCarros(data));
  };

  useEffect(() => {
    cargar();
  }, []);

  const agregar = () => {
    fetch("http://localhost:3001/carros", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ modelo }),
    })
      .then(() => {
        setModelo("");
        cargar();
      });
  };

  return (
    <div>
      <h1>🚗 Inventario</h1>

      <input
        placeholder="Modelo del carro"
        value={modelo}
        onChange={(e) => setModelo(e.target.value)}
      />

      <button onClick={agregar}>
        Agregar carro
      </button>

      <h3>Lista de carros</h3>

      {carros.map(c => (
        <div key={c.id}>
          {c.modelo} - {c.estado}
        </div>
      ))}
    </div>
  );
}