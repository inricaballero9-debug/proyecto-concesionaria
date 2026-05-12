import { useEffect, useState } from "react";

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);

  // 📥 cargar usuarios desde backend
  const cargarUsuarios = async () => {
    try {
      const res = await fetch("http://localhost:3001/usuarios");
      const data = await res.json();
      setUsuarios(data);
    } catch (error) {
      console.log("Error cargando usuarios:", error);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  return (
    <div>
      <h1>👤 Usuarios registrados</h1>

      {usuarios.length === 0 ? (
        <p>No hay usuarios registrados</p>
      ) : (
        usuarios.map((u) => (
          <div key={u.id}>
            👤 {u.nombre} - 📧 {u.email}
          </div>
        ))
      )}
    </div>
  );
};

export default Usuarios;