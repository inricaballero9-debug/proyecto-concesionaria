const CocheList = ({ coches, onEdit, onDelete }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Marca</th>
          <th>Modelo</th>
          <th>Anio</th>
          <th>Color</th>
          <th>Precio</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {coches.map((c) => (
          <tr key={c.id}>
            <td>{c.marca}</td>
            <td>{c.modelo}</td>
            <td>{c.anio}</td>
            <td>{c.color}</td>
            <td>${c.precio}</td>

            <td>
              <button onClick={() => onEdit(c)}>
                Editar
              </button>

              <button onClick={() => onDelete(c.id)}>
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default CocheList
