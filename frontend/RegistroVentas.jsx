import { useEffect, useState } from "react";

export default function RegistroVentas() {
  const [ventas, setVentas] = useState([]);

  const cargarVentas = async () => {
    try {
      const res = await fetch("http://localhost:3001/ventas");
      const data = await res.json();
      setVentas(data);
    } catch (error) {
      console.log("Error cargando ventas:", error);
    }
  };

  useEffect(() => {
    cargarVentas();
  }, []);

  return (
    <div>
      <h1>📋 Registro de ventas</h1>

      {ventas.length === 0 ? (
        <p>No hay ventas registradas</p>
      ) : (
        ventas.map((v, index) => (
          <div key={index}>
            🚗 ID carro: {v.idCarro} | 👤 Cliente: {v.cliente}
          </div>
        ))
      )}
    </div>
  );
}