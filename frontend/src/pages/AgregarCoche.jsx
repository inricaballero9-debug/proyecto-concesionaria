import { useState } from "react";

const AgregarCoche = () => {
  const [form, setForm] = useState({
    marca: "",
    modelo: "",
    anio: "",
    color: "",
    precio: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:3001/autos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        marca: form.marca,
        modelo: form.modelo,
        anio: Number(form.anio),
        color: form.color,
        precio: Number(form.precio),
      }),
    });

    alert("🚗 Auto agregado");

    setForm({
      marca: "",
      modelo: "",
      anio: "",
      color: "",
      precio: "",
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>➕ Agregar Auto</h1>

      <form onSubmit={handleSubmit}>
        <input name="marca" placeholder="Marca" value={form.marca} onChange={handleChange} />
        <br /><br />

        <input name="modelo" placeholder="Modelo" value={form.modelo} onChange={handleChange} />
        <br /><br />

        <input name="anio" placeholder="Año" value={form.anio} onChange={handleChange} />
        <br /><br />

        <input name="color" placeholder="Color" value={form.color} onChange={handleChange} />
        <br /><br />

        <input name="precio" placeholder="Precio" value={form.precio} onChange={handleChange} />
        <br /><br />

        <button type="submit">Guardar auto</button>
      </form>
    </div>
  );
};

export default AgregarCoche;
