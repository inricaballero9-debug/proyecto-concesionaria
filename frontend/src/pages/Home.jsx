import { useEffect, useState } from "react";

import CocheForm from "../components/CocheForm";
import CocheList from "../components/CocheList";

import {
  getCoches,
  createCoche,
  updateCoche,
  deleteCoche,
} from "../services/api";

const Home = () => {
  const [coches, setCoches] = useState([]);
  const [editing, setEditing] = useState(null);

  const loadCoches = async () => {
    try {
      const data = await getCoches();
      setCoches(data);
    } catch (err) {
      console.log(err);
      alert("Error cargando coches");
    }
  };

  useEffect(() => {
    loadCoches();
  }, []);

  const handleCreate = async (data) => {
    try {
      await createCoche(data);
      loadCoches();
    } catch (err) {
      alert("Error creando coche");
    }
  };

  const handleUpdate = async (data) => {
    try {
      await updateCoche(editing.id, data);
      setEditing(null);
      loadCoches();
    } catch (err) {
      alert("Error actualizando coche");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar coche?")) return;

    try {
      await deleteCoche(id);
      loadCoches();
    } catch (err) {
      alert("Error eliminando coche");
    }
  };

  return (
    <div>
      <h1>🚗 Concesionaria</h1>

      <CocheForm
        onSubmit={editing ? handleUpdate : handleCreate}
        initialData={editing}
      />

      <CocheList
        coches={coches}
        onEdit={setEditing}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Home;