import { useEffect, useState } from "react"

const CocheForm = ({ onSubmit, initialData }) => {
  const [form, setForm] = useState({
    marca: "",
    modelo: "",
    anio: "",
    color: "",
    precio: "",
  })

  useEffect(() => {
    if (initialData) {
      setForm(initialData)
    }
  }, [initialData])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.marca || !form.modelo) {
      alert("Marca y modelo son obligatorios")
      return
    }

    onSubmit({
      ...form,
      anio: parseInt(form.anio),
      precio: parseFloat(form.precio),
    })

    setForm({
      marca: "",
      modelo: "",
      anio: "",
      color: "",
      precio: "",
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="marca"
        placeholder="Marca"
        value={form.marca}
        onChange={handleChange}
      />

      <input
        name="modelo"
        placeholder="Modelo"
        value={form.modelo}
        onChange={handleChange}
      />

      <input
        name="anio"
        placeholder="Anio"
        value={form.anio}
        onChange={handleChange}
      />

      <input
        name="color"
        placeholder="Color"
        value={form.color}
        onChange={handleChange}
      />

      <input
        name="precio"
        placeholder="Precio"
        value={form.precio}
        onChange={handleChange}
      />

      <button type="submit">
        Guardar
      </button>
    </form>
  )
}

export default CocheForm
