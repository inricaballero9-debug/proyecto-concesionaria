import { useEffect, useState } from "react";

export default function RegistroVentas() {
  const [ventas, setVentas] = useState([]);

  const cargarVentas = async () => {
    try {
      const res = await fetch(
        "http://localhost:3001/ventas"
      );

      const data = await res.json();

      setVentas(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    cargarVentas();
  }, []);

  return (
    <div>
      <h1>📋 Registro de ventas</h1>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
        }}
      >
        <thead
          style={{
            background: "#111827",
            color: "white",
          }}
        >
          <tr>
            <th>ID Venta</th>
            <th>Cliente</th>
            <th>Carro</th>
            <th>Fecha</th>
          </tr>
        </thead>

        <tbody>
          {ventas.length === 0 ? (
            <tr>
              <td colSpan="4">
                No hay ventas registradas
              </td>
            </tr>
          ) : (
            ventas.map((v) => (
              <tr key={v.id}>
                <td>{v.id}</td>

                <td>{v.cliente}</td>

                <td>
                  {v.marca} {v.modelo}
                </td>

                <td>{v.fecha}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
