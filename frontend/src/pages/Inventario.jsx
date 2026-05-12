import { useEffect, useState } from "react";

export default function Inventario() {
  const [carros, setCarros] = useState([]);

  const cargar = async () => {
    const res = await fetch("http://localhost:3001/autos");
    const data = await res.json();
    setCarros(data);
  };

  useEffect(() => {
    cargar();
  }, []);

  const eliminar = async (id) => {
    await fetch(`http://localhost:3001/autos/${id}`, {
      method: "DELETE",
    });

    cargar();
  };

  const editar = async (carro) => {
    const marca = prompt("Marca", carro.marca);
    const modelo = prompt("Modelo", carro.modelo);
    const anio = prompt("Año", carro.anio);
    const color = prompt("Color", carro.color);
    const precio = prompt("Precio", carro.precio);
    const estado = prompt("Estado (disponible/vendido)", carro.estado);

    await fetch(`http://localhost:3001/autos/${carro.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        marca,
        modelo,
        anio,
        color,
        precio,
        estado,
      }),
    });

    cargar();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🚗 Inventario</h1>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Marca</th>
            <th>Modelo</th>
            <th>Año</th>
            <th>Color</th>
            <th>Precio</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {carros.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.marca}</td>
              <td>{c.modelo}</td>
              <td>{c.anio}</td>
              <td>{c.color}</td>
              <td>${c.precio}</td>

              <td>
                {c.estado === "vendido" ? "Vendido" : "Disponible"}
              </td>

              <td>
                <button onClick={() => editar(c)}>✏️ Editar</button>
                <button onClick={() => eliminar(c.id)}>❌ Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}