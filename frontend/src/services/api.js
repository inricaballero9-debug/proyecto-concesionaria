const URL = "http://localhost:3001/coches";

export const getCoches = async () => {
  const res = await fetch(URL);
  return res.json();
};

export const createCoche = async (data) => {
  await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const updateCoche = async (id, data) => {
  await fetch(`${URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const deleteCoche = async (id) => {
  await fetch(`${URL}/${id}`, {
    method: "DELETE",
  });
};